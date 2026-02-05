import { useMemo, useState } from "react"
import { Modal } from "../../components/Modal"
import { officialEvents } from "../../data/sampleData"
import type { OfficialEvent } from "../../data/types"

export function Home({ onCreateEvent }: { onCreateEvent: () => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = useMemo<OfficialEvent | null>(
    () => officialEvents.find((e) => e.id === selectedId) ?? null,
    [selectedId],
  )

  return (
    <div className="hc-screen">
      <div className="hc-sectionHeader">
        <div>
          <div className="hc-h1">Welcome to Champion Connect</div>
          <div className="hc-subtle">Official & big happenings on/off base</div>
        </div>
      </div>

      <div className="hc-stack" aria-label="Official events">
        {officialEvents.map((e) => (
          <button
            key={e.id}
            type="button"
            className={`hc-card hc-card--accent-${e.accent} hc-cardBtn`}
            onClick={() => setSelectedId(e.id)}
            aria-label={`Open ${e.title}`}
          >
            <div className="hc-card__tag">{e.tag}</div>
            <div className="hc-card__title">{e.title}</div>
            <div className="hc-card__meta">
              <span>{e.when}</span>
              <span className="hc-dot" />
              <span>{e.where}</span>
            </div>
            <div className="hc-card__body">{e.details}</div>
          </button>
        ))}
      </div>

      <div className="hc-card hc-card--accent-green" style={{ marginTop: 16 }}>
        <div className="hc-card__title" style={{ marginTop: 0 }}>
          Hosting something?
        </div>
        <div className="hc-card__body" style={{ marginTop: 8 }}>
          Post your own community event and automatically start a group chat for planning.
        </div>
        <div className="hc-row" style={{ marginTop: 12, justifyContent: "space-between" }}>
          <div className="hc-subtle">Takes 30 seconds</div>
          <button className="hc-btn hc-btn--primary" onClick={onCreateEvent}>
            Submit an event
          </button>
        </div>
      </div>

      <div className="hc-card hc-card--plain" style={{ marginTop: 16 }}>
        <div className="hc-card__title">Quick tips</div>
        <div className="hc-card__body">
          Use the tabs below to find events, rideshares, and chats. Joining an event or ride will automatically add a group chat.
        </div>
      </div>

      <Modal
        open={selectedId !== null}
        title={selected?.title ?? "Event"}
        onClose={() => setSelectedId(null)}
      >
        {selected && (
          <div className="hc-stack" style={{ gap: 12 }}>
            <div className={`hc-card hc-card--accent-${selected.accent}`}>
              <div className="hc-card__tag">{selected.tag}</div>
              <div className="hc-card__title">{selected.title}</div>
              <div className="hc-card__meta">
                <span>{selected.when}</span>
                <span className="hc-dot" />
                <span>{selected.where}</span>
              </div>
              <div className="hc-card__body" style={{ marginTop: 10 }}>
                {selected.details}
              </div>
            </div>

            <div className="hc-card hc-card--plain">
              <div className="hc-card__title" style={{ marginTop: 0 }}>Sample details</div>
              <div className="hc-card__body" style={{ marginTop: 8 }}>
                Bring a valid ID if required, arrive 10 minutes early, and check base announcements for last‑minute changes.
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
