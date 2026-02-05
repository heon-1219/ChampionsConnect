import { useState } from "react"
import { Modal } from "../../components/Modal"

type HelpTopic = "OPSEC" | "Battle buddy" | "SHARP" | "EO" | "BH" | "UMT" | "Local Police" | "MP"

export function Help() {
  const [topic, setTopic] = useState<HelpTopic | null>(null)

  function resetDemo() {
    try {
      localStorage.removeItem("hc_state_v1")
    } catch {
      // ignore
    }
    window.location.reload()
  }

  return (
    <div className="hc-screen">
      <div className="hc-sectionHeader">
        <div>
          <div className="hc-h1">Help & safety</div>
          <div className="hc-subtle">Reminders and quick access to support resources</div>
        </div>
      </div>

      <div className="hc-stack" aria-label="Safety & help">
        <div className="hc-card hc-card--accent-orange">
          <div className="hc-row" style={{ justifyContent: "space-between" }}>
            <span className="hc-pill hc-pill--warn">High priority</span>
            <span className="hc-pill">OPSEC</span>
          </div>
          <div className="hc-card__title">OPSEC reminder</div>
          <div className="hc-card__body" style={{ marginTop: 8 }}>
            Avoid posting unit movement details, schedules, exact meet points, or info that can identify where people live/work.
            Keep posts general and use DMs for logistics.
          </div>
          <div className="hc-row" style={{ marginTop: 12, justifyContent: "flex-end" }}>
            <button type="button" className="hc-btn" onClick={() => setTopic("OPSEC")}>
              More
            </button>
          </div>
        </div>

        <div className="hc-card hc-card--accent-purple">
          <div className="hc-row" style={{ justifyContent: "space-between" }}>
            <span className="hc-pill hc-pill--warn">High priority</span>
            <span className="hc-pill">Battle buddy</span>
          </div>
          <div className="hc-card__title">Use the battle buddy system</div>
          <div className="hc-card__body" style={{ marginTop: 8 }}>
            Going off‑base or meeting new people? Go with a buddy, set a check‑in time, and have a clear ride plan.
            If anything feels off, leave and get help.
          </div>
          <div className="hc-row" style={{ marginTop: 12, justifyContent: "flex-end" }}>
            <button type="button" className="hc-btn" onClick={() => setTopic("Battle buddy")}>
              More
            </button>
          </div>
        </div>

        <div className="hc-card hc-card--plain">
          <div className="hc-row" style={{ justifyContent: "space-between" }}>
            <div className="hc-card__title" style={{ marginTop: 0 }}>
              Contacts
            </div>
            <span className="hc-pill hc-pill--warn">High priority</span>
          </div>
          <div className="hc-card__body" style={{ marginTop: 8 }}>
            These buttons are placeholders that look like they work. In a real app, they’d open official phone numbers, hours, and verified links.
          </div>

          <div className="hc-stack" style={{ gap: 10, marginTop: 12 }}>
            <button type="button" className="hc-linkBtn" onClick={() => setTopic("SHARP")} aria-label="Open SHARP resources">
              <div className="hc-linkBtn__left">
                <div className="hc-linkBtn__title">SHARP</div>
                <div className="hc-linkBtn__meta">Sexual Harassment/Assault Response & Prevention</div>
              </div>
              <div className="hc-linkBtn__right" aria-hidden="true">
                <span className="hc-linkBtn__pill">24/7</span>
                <span className="hc-linkBtn__chev">›</span>
              </div>
            </button>

            <button type="button" className="hc-linkBtn" onClick={() => setTopic("EO")} aria-label="Open Equal Opportunity resources">
              <div className="hc-linkBtn__left">
                <div className="hc-linkBtn__title">EO</div>
                <div className="hc-linkBtn__meta">Equal Opportunity (workplace concerns, discrimination, climate)</div>
              </div>
              <div className="hc-linkBtn__right" aria-hidden="true">
                <span className="hc-linkBtn__pill">Support</span>
                <span className="hc-linkBtn__chev">›</span>
              </div>
            </button>

            <button type="button" className="hc-linkBtn" onClick={() => setTopic("BH")} aria-label="Open Behavioral Health resources">
              <div className="hc-linkBtn__left">
                <div className="hc-linkBtn__title">BH</div>
                <div className="hc-linkBtn__meta">Behavioral Health (stress, sleep, anxiety, counseling)</div>
              </div>
              <div className="hc-linkBtn__right" aria-hidden="true">
                <span className="hc-linkBtn__pill">Care</span>
                <span className="hc-linkBtn__chev">›</span>
              </div>
            </button>

            <button type="button" className="hc-linkBtn" onClick={() => setTopic("UMT")} aria-label="Open Unit Ministry Team resources">
              <div className="hc-linkBtn__left">
                <div className="hc-linkBtn__title">UMT</div>
                <div className="hc-linkBtn__meta">Unit Ministry Team (confidential support, chaplain services)</div>
              </div>
              <div className="hc-linkBtn__right" aria-hidden="true">
                <span className="hc-linkBtn__pill">Confidential</span>
                <span className="hc-linkBtn__chev">›</span>
              </div>
            </button>

            <button type="button" className="hc-linkBtn" onClick={() => setTopic("MP")} aria-label="Open military police resources">
              <div className="hc-linkBtn__left">
                <div className="hc-linkBtn__title">MP</div>
                <div className="hc-linkBtn__meta">On‑base incidents, escorts, reports</div>
              </div>
              <div className="hc-linkBtn__right" aria-hidden="true">
                <span className="hc-linkBtn__pill">On‑base</span>
                <span className="hc-linkBtn__chev">›</span>
              </div>
            </button>

            <button type="button" className="hc-linkBtn" onClick={() => setTopic("Local Police")} aria-label="Open local police resources">
              <div className="hc-linkBtn__left">
                <div className="hc-linkBtn__title">Local Police</div>
                <div className="hc-linkBtn__meta">Off‑base emergencies and safety concerns</div>
              </div>
              <div className="hc-linkBtn__right" aria-hidden="true">
                <span className="hc-linkBtn__pill">Emergency</span>
                <span className="hc-linkBtn__chev">›</span>
              </div>
            </button>
          </div>
        </div>

        <div className="hc-card hc-card--plain">
          <div className="hc-row" style={{ justifyContent: "space-between" }}>
            <div className="hc-card__title" style={{ marginTop: 0 }}>Demo</div>
            <span className="hc-pill">Prototype</span>
          </div>
          <div className="hc-card__body" style={{ marginTop: 8 }}>
            If your app is showing older sample content, reset the demo data to reload the latest defaults.
          </div>
          <div className="hc-row" style={{ marginTop: 12, justifyContent: "flex-end" }}>
            <button type="button" className="hc-btn hc-btn--danger" onClick={resetDemo}>
              Reset demo data
            </button>
          </div>
        </div>
      </div>

      <Modal open={topic !== null} title={topic ?? "Help"} onClose={() => setTopic(null)}>
        <div className="hc-stack" style={{ gap: 12 }}>
          <div className="hc-card hc-card--soft">
            <div className="hc-card__title" style={{ marginTop: 0 }}>Placeholder</div>
            <div className="hc-card__body" style={{ marginTop: 8 }}>
              This is a UI placeholder. In a real app, this would open official contact methods, hours, and verified resources for “{topic}”.
            </div>
          </div>

          {(topic === "OPSEC" || topic === "Battle buddy") && (
            <div className="hc-card hc-card--plain">
              <div className="hc-card__title" style={{ marginTop: 0 }}>Quick guidance</div>
              {topic === "OPSEC" ? (
                <div className="hc-card__body" style={{ marginTop: 8 }}>
                  Keep location/time details vague in public posts. Avoid photos that reveal badges, ID cards, documents, or unit signage.
                  When in doubt, don’t post.
                </div>
              ) : (
                <div className="hc-card__body" style={{ marginTop: 8 }}>
                  Share your plan with a friend, use a buddy, and pick safe meet-up spots. If you feel unsafe, leave and contact help.
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
