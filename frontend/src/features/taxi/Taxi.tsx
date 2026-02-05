import { useMemo, useState } from "react"
import type { RideSharePost } from "../../data/types"
import { formatDateTime } from "../../utils/time"
import { Modal } from "../../components/Modal"
import { IconMail } from "../../components/Icons"
import { JoinRideModal } from "./JoinRideModal"
import { RideRequestsModal } from "./RideRequestsModal"

export function Taxi({
  rides,
  currentUser,
  onRequestJoin,
  onRespondRequest,
}: {
  rides: RideSharePost[]
  currentUser: string
  onRequestJoin: (rideId: string, message: string) => void
  onRespondRequest: (rideId: string, requestId: string, action: "accept" | "decline") => void
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [requestsOpen, setRequestsOpen] = useState(false)
  const selected = useMemo(() => rides.find((r) => r.id === selectedId) ?? null, [rides, selectedId])
  const isOwner = selected ? selected.postedBy === currentUser : false

  const pendingAcrossMyRides = useMemo(() => {
    return rides
      .filter((r) => r.postedBy === currentUser)
      .reduce((sum, r) => sum + (r.requests ?? []).filter((req) => req.status === "pending").length, 0)
  }, [currentUser, rides])

  const incomingRequests = useMemo(() => {
    const out: Array<{ ride: RideSharePost; id: string; requester: string; message: string; ts: string; status: string }> = []
    for (const ride of rides) {
      if (ride.postedBy !== currentUser) continue
      for (const req of ride.requests ?? []) {
        out.push({
          ride,
          id: req.id,
          requester: req.requester,
          message: req.message,
          ts: req.ts,
          status: req.status,
        })
      }
    }
    out.sort((a, b) => {
      if (a.status === b.status) return b.ts.localeCompare(a.ts)
      if (a.status === "pending") return -1
      if (b.status === "pending") return 1
      return b.ts.localeCompare(a.ts)
    })
    return out
  }, [currentUser, rides])

  const myOutgoingRequests = useMemo(() => {
    const out: Array<{
      ride: RideSharePost
      status: string
      message: string
      ts: string
    }> = []
    for (const ride of rides) {
      const req = (ride.requests ?? []).find((r) => r.requester === currentUser)
      if (!req) continue
      out.push({ ride, status: req.status, message: req.message, ts: req.ts })
    }
    out.sort((a, b) => b.ts.localeCompare(a.ts))
    return out
  }, [currentUser, rides])

  const requests = useMemo(() => {
    type Incoming = {
      kind: "incoming"
      ride: RideSharePost
      id: string
      requester: string
      message: string
      ts: string
      status: string
    }
    type Outgoing = {
      kind: "outgoing"
      ride: RideSharePost
      message: string
      ts: string
      status: string
    }

    const out: Array<Incoming | Outgoing> = []
    for (const r of incomingRequests) {
      out.push({
        kind: "incoming",
        ride: r.ride,
        id: r.id,
        requester: r.requester,
        message: r.message,
        ts: r.ts,
        status: r.status,
      })
    }
    for (const r of myOutgoingRequests) {
      out.push({ kind: "outgoing", ride: r.ride, message: r.message, ts: r.ts, status: r.status })
    }

    out.sort((a, b) => {
      const aPending = a.status === "pending"
      const bPending = b.status === "pending"
      if (aPending !== bPending) return aPending ? -1 : 1
      return b.ts.localeCompare(a.ts)
    })
    return out
  }, [incomingRequests, myOutgoingRequests])

  const hasAnyPending = useMemo(() => {
    return (
      incomingRequests.some((r) => r.status === "pending") ||
      myOutgoingRequests.some((r) => r.status === "pending")
    )
  }, [incomingRequests, myOutgoingRequests])

  return (
    <div className="hc-screen">
      <div className="hc-sectionHeader">
        <div>
          <div className="hc-h1">Taxi</div>
          <div className="hc-subtle">Rideshare with soldiers heading the same way</div>
        </div>

        <button
          className="hc-iconBtn"
          type="button"
          onClick={() => setRequestsOpen(true)}
          aria-label="Requests"
        >
          <IconMail size={22} />
          {hasAnyPending && <span className="hc-badge" aria-label="Pending requests" />}
        </button>
      </div>

      <Modal open={requestsOpen} title="Requests" onClose={() => setRequestsOpen(false)}>
        <div className="hc-stack" style={{ gap: 12 }}>
          <div className="hc-subtle">
            {pendingAcrossMyRides > 0
              ? `You have ${pendingAcrossMyRides} pending request${pendingAcrossMyRides === 1 ? "" : "s"} to review.`
              : "Incoming requests show Accept/Decline. Sent requests show status."}
          </div>

          {requests.length === 0 ? (
            <div className="hc-card hc-card--soft">
              <div className="hc-card__title" style={{ marginTop: 0 }}>No requests</div>
              <div className="hc-card__body" style={{ marginTop: 8 }}>When you request a ride (or others request yours), it’ll show up here.</div>
            </div>
          ) : (
            <div className="hc-reqList">
              {requests.map((r) => {
                const key = r.kind === "incoming" ? `${r.ride.id}_${r.id}` : `out_${r.ride.id}`
                const direction = r.kind === "incoming" ? "Incoming" : "Pending"
                const title = r.kind === "incoming" ? r.requester : `${r.ride.from} → ${r.ride.to}`
                const meta =
                  r.kind === "incoming"
                    ? `${r.ride.from} → ${r.ride.to} • ${formatDateTime(r.ts)}`
                    : `Posted by ${r.ride.postedBy} • ${formatDateTime(r.ts)}`

                const showStatusPill = r.kind === "incoming" || r.status !== "pending"

                return (
                  <div key={key} className="hc-reqRow">
                    <div className="hc-reqRow__top">
                      <div style={{ minWidth: 0 }}>
                        <div className="hc-reqRow__title">{title}</div>
                        <div className="hc-reqRow__meta">{meta}</div>
                      </div>
                      <div className="hc-row" style={{ gap: 8 }}>
                        <span className={"hc-pill" + (direction === "Pending" ? " hc-pill--warn" : "")}>{direction}</span>
                        {showStatusPill ? (
                          <span className={"hc-pill" + (r.status === "pending" ? " hc-pill--warn" : "")}>{r.status}</span>
                        ) : null}
                      </div>
                    </div>
                    <div className="hc-reqRow__msg">{r.message}</div>
                    {r.kind === "incoming" ? (
                      <div className="hc-reqRow__actions">
                        <button className="hc-btn hc-btn--sm" type="button" onClick={() => setSelectedId(r.ride.id)}>
                          View
                        </button>
                        {r.status === "pending" ? (
                          <div className="hc-row" style={{ justifyContent: "flex-end", gap: 8 }}>
                            <button className="hc-btn hc-btn--sm" onClick={() => onRespondRequest(r.ride.id, r.id, "decline")}>
                              Decline
                            </button>
                            <button className="hc-btn hc-btn--primary hc-btn--sm" onClick={() => onRespondRequest(r.ride.id, r.id, "accept")}>
                              Accept
                            </button>
                          </div>
                        ) : (
                          <div />
                        )}
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </Modal>

      <div className="hc-stack">
        {rides.map((ride) => {
          const seatsLeft = Math.max(0, ride.seatsTotal - ride.seatsTaken)
          const full = seatsLeft === 0
          const owner = ride.postedBy === currentUser
          const pendingCount = (ride.requests ?? []).filter((r) => r.status === "pending").length
          const myReq = (ride.requests ?? []).find((r) => r.requester === currentUser)
          const myStatus = myReq?.status
          return (
            <button
              key={ride.id}
              className="hc-card hc-card--plain hc-cardBtn"
              onClick={() => setSelectedId(ride.id)}
              disabled={full && !owner}
              aria-label={`Open ride ${ride.from} to ${ride.to}`}
            >
              <div className="hc-row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ minWidth: 0, textAlign: "left" }}>
                  <div className="hc-card__title">{ride.from} → {ride.to}</div>
                  <div className="hc-card__meta" style={{ marginTop: 8 }}>
                    <span>{formatDateTime(ride.departAt)}</span>
                    <span className="hc-dot" />
                    <span>Posted by {ride.postedBy}</span>
                  </div>
                </div>
                <div className="hc-row" style={{ gap: 8 }}>
                  {owner ? (
                    <div className={"hc-pill" + (pendingCount > 0 ? " hc-pill--warn" : "")}>{pendingCount} req</div>
                  ) : myStatus ? (
                    <div className={"hc-pill" + (myStatus === "pending" ? " hc-pill--warn" : "")}>{myStatus}</div>
                  ) : null}
                  <div className={"hc-pill" + (full ? " hc-pill--warn" : "")}>{seatsLeft} left</div>
                </div>
              </div>

              <div className="hc-card__body" style={{ marginTop: 10, textAlign: "left" }}>{ride.notes}</div>
              <div className="hc-row" style={{ marginTop: 12, justifyContent: "space-between" }}>
                <div className="hc-subtle">
                  {owner ? "Tap to manage join requests" : myStatus ? `Status: ${myStatus}` : "Tap to request to join"}
                </div>
                <div className="hc-btn">{owner ? "Requests" : "Request"}</div>
              </div>
            </button>
          )
        })}
      </div>

      <JoinRideModal
        open={selectedId !== null && !isOwner}
        ride={selected && !isOwner ? selected : null}
        onClose={() => setSelectedId(null)}
        onSubmit={(message) => {
          if (!selectedId) return
          onRequestJoin(selectedId, message)
          setSelectedId(null)
        }}
      />

      <RideRequestsModal
        open={selectedId !== null && isOwner}
        ride={selected && isOwner ? selected : null}
        onClose={() => setSelectedId(null)}
        onRespond={(requestId, action) => {
          if (!selectedId) return
          onRespondRequest(selectedId, requestId, action)
        }}
      />
    </div>
  )
}
