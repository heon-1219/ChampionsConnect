import type { NotificationItem } from "../data/types"
import { Modal } from "./Modal"
import { formatTimeShort } from "../utils/time"

export function NotificationsPanel({
  open,
  items,
  onClose,
  onMarkAllRead,
}: {
  open: boolean
  items: NotificationItem[]
  onClose: () => void
  onMarkAllRead: () => void
}) {
  const unread = items.filter((n) => n.unread).length

  return (
    <Modal open={open} title="Notifications" onClose={onClose}>
      <div className="hc-row" style={{ justifyContent: "space-between", marginBottom: 12 }}>
        <div className="hc-subtle">{unread} unread</div>
        <button className="hc-btn" onClick={onMarkAllRead}>
          Mark all read
        </button>
      </div>

      <div className="hc-stack">
        {items.map((n) => (
          <div key={n.id} className={"hc-card hc-card--plain" + (n.unread ? " hc-card--unread" : "")}>
            <div className="hc-row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ minWidth: 0 }}>
                <div className="hc-card__title">{n.title}</div>
                <div className="hc-card__body" style={{ marginTop: 6 }}>{n.body}</div>
              </div>
              <div className="hc-subtle">{formatTimeShort(n.ts)}</div>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  )
}
