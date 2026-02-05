import { useEffect, useMemo, useRef, useState } from "react"
import "./App.css"
import type { AppState, TabKey } from "./data/types"
import { initialState, CURRENT_USER } from "./data/sampleData"
import { useLocalStorageState } from "./state/useLocalStorage"
import { ensureChatForReference, leaveChat, sendChatMessage } from "./state/appLogic"
import { TopBar } from "./components/TopBar"
import { BottomNav } from "./components/BottomNav"
import { NotificationsPanel } from "./components/NotificationsPanel"
import { Toast, type ToastState } from "./components/Toast"
import { createId } from "./utils/id"
import { Home } from "./features/home/Home"
import { Events } from "./features/events/Events"
import { EventCreateModal } from "./features/events/EventCreateModal"
import { Taxi } from "./features/taxi/Taxi"
import { RideCreateModal } from "./features/taxi/RideCreateModal"
import { Chats } from "./features/chats/Chats"
import { ChatThreadView } from "./features/chats/ChatThreadView"
import { IconArrowLeft, IconPlus } from "./components/Icons"
import { Profile } from "./features/profile/Profile"
import { Help } from "./features/help/Help"
import champLogoUrl from "./assets/champ.jpg"

function App() {
  const [tab, setTab] = useState<TabKey>("home")
  const [activeChatId, setActiveChatId] = useState<string | null>(null)
  const [state, setState] = useLocalStorageState<AppState>("hc_state_v1", initialState)

  const [screen, setScreen] = useState<null | "profile">(null)

  const [createEventOpen, setCreateEventOpen] = useState(false)
  const [createRideOpen, setCreateRideOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [toast, setToast] = useState<ToastState>({ open: false, message: "" })

  const unreadCount = useMemo(() => state.notifications.filter((n) => n.unread).length, [state.notifications])
  const activeThread = useMemo(() => state.chats.find((c) => c.id === activeChatId) ?? null, [activeChatId, state.chats])
  const profile = state.profile ?? { nickname: CURRENT_USER, age: 0, bio: "" }
  const currentUser = (profile.nickname || "").trim() || CURRENT_USER

  const migratedRef = useRef(false)

  useEffect(() => {
    if (migratedRef.current) return
    migratedRef.current = true

    const rankPrefix =
      /^(?:PVT|PV2|PFC|SPC|CPL|SGT|SSG|SFC|MSG|1SG|SGM|WO1|CW2|CW3|CW4|CW5|2LT|1LT|LT|CPT|MAJ|LTC|COL|BG|MG|LTG|GEN)\.?\s+/i

    const stripRank = (name: string) => {
      const trimmed = (name || "").trim()
      if (!trimmed) return trimmed
      const stripped = trimmed.replace(rankPrefix, "").trim()
      return stripped || trimmed
    }

    const needs = (s: AppState) => {
      if (rankPrefix.test(s.profile?.nickname || "")) return true
      if (s.events.some((e) => rankPrefix.test(e.createdBy))) return true
      if (
        s.rides.some((r) => {
          const anyRide = r as unknown as { postedBy?: string; requests?: unknown }
          if (rankPrefix.test(anyRide.postedBy || "")) return true
          if (!Array.isArray(anyRide.requests)) return true
          return (anyRide.requests as any[]).some((req) => rankPrefix.test(String(req?.requester || "")))
        })
      )
        return true
      if (s.notifications.some((n) => rankPrefix.test(n.title) || rankPrefix.test(n.body))) return true
      if (
        s.chats.some(
          (c) =>
            c.members.some((m) => rankPrefix.test(m)) ||
            c.messages.some((m) => m.sender !== "System" && rankPrefix.test(m.sender)),
        )
      )
        return true
      return false
    }

    if (!needs(state)) return

    setState({
      ...state,
      profile: {
        nickname: stripRank(state.profile?.nickname || CURRENT_USER),
        age: state.profile?.age ?? 0,
        bio: state.profile?.bio ?? "",
      },
      events: state.events.map((e) => ({ ...e, createdBy: stripRank(e.createdBy) })),
      rides: state.rides.map((r) => {
        const anyRide = r as unknown as { requests?: unknown }
        const requests = Array.isArray(anyRide.requests) ? (anyRide.requests as any[]) : []
        return {
          ...r,
          postedBy: stripRank(r.postedBy),
          requests: requests
            .map((req) => ({
              id: String(req?.id || ""),
              requester: stripRank(String(req?.requester || "")),
              message: String(req?.message || ""),
              ts: String(req?.ts || new Date().toISOString()),
              status: req?.status === "accepted" || req?.status === "declined" ? req.status : "pending",
            }))
            .filter((req) => req.id && req.requester),
        }
      }),
      notifications: state.notifications.map((n) => ({ ...n, title: stripRank(n.title), body: stripRank(n.body) })),
      chats: state.chats.map((c) => ({
        ...c,
        members: c.members.map(stripRank),
        messages: c.messages.map((m) => (m.sender === "System" ? m : { ...m, sender: stripRank(m.sender) })),
      })),
    })
  }, [setState, state])

  function showToast(message: string) {
    setToast({ open: true, message })
  }

  function joinEvent(eventId: string) {
    const evt = state.events.find((e) => e.id === eventId)
    if (!evt) return
    if (evt.attendingNow >= evt.maxPeople) {
      showToast("That event is full")
      return
    }

    let next: AppState = {
      ...state,
      events: state.events.map((e) => (e.id === eventId ? { ...e, attendingNow: Math.min(e.maxPeople, e.attendingNow + 1) } : e)),
    }

    next = ensureChatForReference(next, "event", eventId, evt.eventName, currentUser)
    const createdThread = next.chats.find((c) => c.kind === "event" && c.referenceId === eventId)
    if (createdThread && createdThread.messages.length === 1) {
      next = sendChatMessage(next, createdThread.id, `Welcome! Quick plan: ${evt.title}`, evt.createdBy)
    }

    setState(next)

    const thread = next.chats.find((c) => c.kind === "event" && c.referenceId === eventId)
    if (thread) {
      setActiveChatId(thread.id)
      setTab("chats")
      showToast("Joined event — chat added")
    }
  }

  function requestJoinRide(rideId: string, message: string) {
    const ride = state.rides.find((r) => r.id === rideId)
    if (!ride) return
    const seatsLeft = Math.max(0, ride.seatsTotal - ride.seatsTaken)
    if (seatsLeft === 0) {
      showToast("That ride is full")
      return
    }

    const rideRequests = ((ride as unknown as { requests?: any[] }).requests ?? []) as any[]
    const existing = rideRequests.find((r) => r?.requester === currentUser)
    if (existing?.status === "pending") {
      showToast("Request already pending")
      return
    }
    if (existing?.status === "accepted") {
      showToast("You’re already accepted")
      return
    }

    let next: AppState = {
      ...state,
      rides: state.rides.map((r) => {
        if (r.id !== rideId) return r
        const req = {
          id: createId("req"),
          requester: currentUser,
          message: (message || "Hey, mind if I join?").trim(),
          ts: new Date().toISOString(),
          status: "pending" as const,
        }
        const prevRequests = Array.isArray((r as unknown as { requests?: unknown }).requests)
          ? ((r as unknown as { requests: any[] }).requests as any[])
          : []
        return { ...r, requests: [req, ...prevRequests] }
      }),
    }

    const title = `${ride.from} → ${ride.to}`
    next = ensureChatForReference(next, "ride", rideId, title, currentUser)
    next = ensureChatForReference(next, "ride", rideId, title, ride.postedBy)
    const thread = next.chats.find((c) => c.kind === "ride" && c.referenceId === rideId)
    if (thread) {
      next = sendChatMessage(next, thread.id, (message || "Hey, mind if I join?").trim(), currentUser)
      next = sendChatMessage(next, thread.id, "Request sent. Waiting for the driver to accept/decline.", "System")
    }

    setState(next)

    const opened = next.chats.find((c) => c.kind === "ride" && c.referenceId === rideId)
    if (opened) {
      setActiveChatId(opened.id)
      setTab("chats")
      showToast("Request sent — pending approval")
    }
  }

  function respondToRideRequest(rideId: string, requestId: string, action: "accept" | "decline") {
    const ride = state.rides.find((r) => r.id === rideId)
    if (!ride) return
    if (ride.postedBy !== currentUser) {
      showToast("Only the ride owner can do that")
      return
    }

    const rideRequests = ((ride as unknown as { requests?: any[] }).requests ?? []) as any[]
    const req = rideRequests.find((r) => r?.id === requestId)
    if (!req) return
    if (req.status !== "pending") {
      showToast("Request already handled")
      return
    }

    const seatsLeft = Math.max(0, ride.seatsTotal - ride.seatsTaken)
    if (action === "accept" && seatsLeft === 0) {
      showToast("No seats left")
      return
    }

    let next: AppState = {
      ...state,
      rides: state.rides.map((r) => {
        if (r.id !== rideId) return r
        const nextStatus = action === "accept" ? ("accepted" as const) : ("declined" as const)
        const prevRequests = Array.isArray((r as unknown as { requests?: unknown }).requests)
          ? ((r as unknown as { requests: any[] }).requests as any[])
          : []
        const nextRequests = prevRequests.map((x) => (x.id === requestId ? { ...x, status: nextStatus } : x))
        return {
          ...r,
          seatsTaken: action === "accept" ? Math.min(r.seatsTotal, r.seatsTaken + 1) : r.seatsTaken,
          requests: nextRequests,
        }
      }),
    }

    const title = `${ride.from} → ${ride.to}`
    next = ensureChatForReference(next, "ride", rideId, title, currentUser)
    next = ensureChatForReference(next, "ride", rideId, title, req.requester)
    const thread = next.chats.find((c) => c.kind === "ride" && c.referenceId === rideId)
    if (thread) {
      next = sendChatMessage(
        next,
        thread.id,
        action === "accept" ? `Accepted ${req.requester}. Please be at pickup 5 minutes early.` : `Declined ${req.requester}.`,
        "System",
      )
    }

    setState(next)
    showToast(action === "accept" ? "Request accepted" : "Request declined")
  }

  const leftAction = (() => {
    if (activeThread) {
      return (
        <button
          className="hc-iconBtn"
          onClick={() => {
            setActiveChatId(null)
            setTab("chats")
          }}
          aria-label="Back to chats"
        >
          <IconArrowLeft size={20} />
          <span style={{ fontWeight: 800 }}>Back</span>
        </button>
      )
    }

    if (screen === "profile") {
      return (
        <button
          className="hc-iconBtn"
          onClick={() => {
            setScreen(null)
          }}
          aria-label="Back"
        >
          <IconArrowLeft size={20} />
          <span style={{ fontWeight: 800 }}>Back</span>
        </button>
      )
    }

    if (tab === "events") {
      return (
        <button className="hc-iconBtn" onClick={() => setCreateEventOpen(true)} aria-label="Create event">
          <IconPlus size={20} />
        </button>
      )
    }

    if (tab === "taxi") {
      return (
        <button className="hc-iconBtn" onClick={() => setCreateRideOpen(true)} aria-label="Post a ride">
          <IconPlus size={20} />
        </button>
      )
    }

    return null
  })()

  return (
    <div className="hc-app">
      <TopBar
        title="Champion Connect"
        logoSrc={champLogoUrl}
        logoAlt="Champion Connect"
        left={leftAction}
        onProfile={() => {
          setScreen("profile")
          setActiveChatId(null)
        }}
        onNotifications={() => setNotificationsOpen(true)}
        unreadCount={unreadCount}
      />

      <main className="hc-content">
        {activeThread ? (
          <>
            <div className="hc-screen" style={{ paddingBottom: 8 }}>
              <div className="hc-card hc-card--soft">
                <div className="hc-row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0 }}>
                    <div className="hc-card__title">{activeThread.title}</div>
                    <div className="hc-subtle" style={{ marginTop: 4 }}>
                      {activeThread.kind === "event" ? "Event group chat" : "Taxi rideshare chat"} • {activeThread.members.length} members
                    </div>
                  </div>
                  <button
                    className="hc-btn hc-btn--danger"
                    onClick={() => {
                      setState(leaveChat(state, activeThread.id))
                      setActiveChatId(null)
                      setTab("chats")
                      showToast("Left chat")
                    }}
                  >
                    Leave chat
                  </button>
                </div>
              </div>
            </div>
            <ChatThreadView
              thread={activeThread}
              currentUser={currentUser}
              onSend={(chatId, text) => setState(sendChatMessage(state, chatId, text, currentUser))}
            />
          </>
        ) : screen === "profile" ? (
          <Profile
            profile={profile}
            onChange={(nextProfile) => {
              setState({ ...state, profile: nextProfile })
              showToast("Profile updated")
            }}
          />
        ) : (
          <>
            {tab === "home" && (
              <Home
                onCreateEvent={() => {
                  setTab("events")
                  setCreateEventOpen(true)
                }}
              />
            )}
            {tab === "events" && <Events events={state.events} onJoin={joinEvent} />}
            {tab === "chats" && (
              <Chats
                chats={state.chats}
                activeChatId={activeChatId}
                onOpen={(id) => {
                  setActiveChatId(id)
                }}
              />
            )}
            {tab === "taxi" && (
              <Taxi
                rides={state.rides}
                currentUser={currentUser}
                onRequestJoin={requestJoinRide}
                onRespondRequest={respondToRideRequest}
              />
            )}
            {tab === "help" && <Help />}
          </>
        )}
      </main>

      <BottomNav
        active={tab}
        onChange={(next) => {
          setTab(next)
          setActiveChatId(null)
          setScreen(null)
        }}
      />

      <EventCreateModal
        open={createEventOpen}
        onClose={() => setCreateEventOpen(false)}
        currentUser={CURRENT_USER}
        onCreate={(evt) => {
          setState({ ...state, events: [evt, ...state.events] })
          showToast("Event created")
        }}
      />

      <RideCreateModal
        open={createRideOpen}
        onClose={() => setCreateRideOpen(false)}
        currentUser={CURRENT_USER}
        onCreate={(ride) => {
          setState({ ...state, rides: [ride, ...state.rides] })
          showToast("Ride posted")
        }}
      />

      <NotificationsPanel
        open={notificationsOpen}
        items={state.notifications}
        onClose={() => setNotificationsOpen(false)}
        onMarkAllRead={() => {
          setState({ ...state, notifications: state.notifications.map((n) => ({ ...n, unread: false })) })
        }}
      />

      <Toast state={toast} onClose={() => setToast({ open: false, message: "" })} />
    </div>
  )
}

export default App
