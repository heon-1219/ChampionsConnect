import { useMemo, useState } from "react"
import type { CommunityEvent } from "../../data/types"
import { Modal } from "../../components/Modal"
import { formatDateTime } from "../../utils/time"

function pad2(n: number) {
  return String(n).padStart(2, "0")
}

function toLocalDayKey(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

function addMonths(d: Date, delta: number) {
  return new Date(d.getFullYear(), d.getMonth() + delta, 1)
}

function daysInMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
}

function monthLabel(d: Date) {
  return d.toLocaleDateString([], { month: "long", year: "numeric" })
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function EventsCalendar({ events }: { events: CommunityEvent[] }) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()))
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null)

  const eventsByDay = useMemo(() => {
    const map = new Map<string, CommunityEvent[]>()
    for (const evt of events) {
      const dt = new Date(evt.when)
      if (Number.isNaN(dt.getTime())) continue
      const key = toLocalDayKey(dt)
      const prev = map.get(key)
      if (prev) prev.push(evt)
      else map.set(key, [evt])
    }
    return map
  }, [events])

  const today = useMemo(() => new Date(), [])
  const first = month
  const offset = (first.getDay() + 6) % 7 // Monday=0
  const totalDays = daysInMonth(month)
  const cells = useMemo(() => {
    const out: Array<{ date: Date | null; key: string | null }> = []
    for (let i = 0; i < offset; i++) out.push({ date: null, key: null })
    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(month.getFullYear(), month.getMonth(), day)
      out.push({ date, key: toLocalDayKey(date) })
    }
    while (out.length % 7 !== 0) out.push({ date: null, key: null })
    return out
  }, [month, offset, totalDays])

  const selectedEvents = selectedDayKey ? eventsByDay.get(selectedDayKey) ?? [] : []

  return (
    <>
      <div className="hc-card hc-card--plain" aria-label="Event calendar">
        <div className="hc-row" style={{ justifyContent: "space-between" }}>
          <div style={{ minWidth: 0 }}>
            <div className="hc-card__title" style={{ marginTop: 0 }}>Calendar</div>
            <div className="hc-subtle" style={{ marginTop: 4 }}>Tap a day to see events</div>
          </div>
          <div className="hc-row" style={{ gap: 8 }}>
            <button className="hc-btn" onClick={() => setMonth((m) => addMonths(m, -1))} aria-label="Previous month">
              Prev
            </button>
            <button className="hc-btn" onClick={() => setMonth((m) => addMonths(m, 1))} aria-label="Next month">
              Next
            </button>
          </div>
        </div>

        <div className="hc-calendar__month" aria-label={monthLabel(month)}>{monthLabel(month)}</div>

        <div className="hc-calendar__dow" aria-hidden="true">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>

        <div className="hc-calendar__grid">
          {cells.map((c, idx) => {
            if (!c.date || !c.key) {
              return <div key={`empty_${idx}`} className="hc-calendar__cell hc-calendar__cell--empty" />
            }
            const isToday = sameDay(c.date, today)
            const has = (eventsByDay.get(c.key)?.length ?? 0) > 0
            const a11yDate = c.date.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })

            return (
              <button
                key={c.key}
                type="button"
                className={
                  "hc-calendar__cell" +
                  (isToday ? " hc-calendar__cell--today" : "") +
                  (has ? " hc-calendar__cell--has" : "")
                }
                onClick={() => setSelectedDayKey(c.key)}
                aria-label={has ? `${a11yDate} (events)` : a11yDate}
              >
                <div className="hc-calendar__day">{c.date.getDate()}</div>
              </button>
            )
          })}
        </div>

      </div>

      <Modal
        open={selectedDayKey !== null}
        title={selectedDayKey ? new Date(`${selectedDayKey}T12:00:00`).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) : "Day"}
        onClose={() => setSelectedDayKey(null)}
      >
        <div className="hc-stack" style={{ gap: 12 }}>
          {selectedEvents.length === 0 ? (
            <div className="hc-card hc-card--soft">
              <div className="hc-card__title" style={{ marginTop: 0 }}>No events</div>
              <div className="hc-card__body" style={{ marginTop: 8 }}>Nothing scheduled for this day yet.</div>
            </div>
          ) : (
            selectedEvents.map((evt) => (
              <div key={evt.id} className="hc-card hc-card--plain">
                <div className="hc-card__title" style={{ marginTop: 0 }}>{evt.eventName}</div>
                <div className="hc-subtle" style={{ marginTop: 4 }}>{evt.title}</div>
                <div className="hc-card__meta" style={{ marginTop: 10 }}>
                  <span>{formatDateTime(evt.when)}</span>
                  <span className="hc-dot" />
                  <span>{evt.location}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </Modal>
    </>
  )
}

export function Events({
  events,
  onJoin,
}: {
  events: CommunityEvent[]
  onJoin: (eventId: string) => void
}) {
  return (
    <div className="hc-screen">
      <div className="hc-sectionHeader">
        <div>
          <div className="hc-h1">Events</div>
          <div className="hc-subtle">Create and join community events</div>
        </div>
      </div>

      <div className="hc-stack" style={{ marginBottom: 12 }}>
        <EventsCalendar events={events} />
      </div>

      <div className="hc-stack">
        {events.map((evt) => {
          const full = evt.attendingNow >= evt.maxPeople
          return (
            <div key={evt.id} className="hc-card hc-card--plain">
              <div className="hc-row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ minWidth: 0 }}>
                  <div className="hc-card__title">{evt.eventName}</div>
                  <div className="hc-subtle" style={{ marginTop: 2 }}>
                    {evt.title}
                  </div>
                </div>
                <div className={"hc-pill" + (full ? " hc-pill--warn" : "")}>{evt.attendingNow}/{evt.maxPeople}</div>
              </div>

              <div className="hc-card__meta" style={{ marginTop: 10 }}>
                <span>{formatDateTime(evt.when)}</span>
                <span className="hc-dot" />
                <span>{evt.location}</span>
              </div>

              {evt.howToGetThere && <div className="hc-card__body" style={{ marginTop: 10 }}><b>How to get there:</b> {evt.howToGetThere}</div>}
              {evt.details && <div className="hc-card__body" style={{ marginTop: 10 }}>{evt.details}</div>}

              <div className="hc-row" style={{ marginTop: 12, justifyContent: "space-between" }}>
                <div className="hc-subtle">Created by {evt.createdBy}</div>
                <button className="hc-btn" disabled={full} onClick={() => onJoin(evt.id)}>
                  {full ? "Full" : "Join"}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
