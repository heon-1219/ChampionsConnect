import { Modal } from "../../components/Modal"
import type { RideJoinRequest, RideJoinRequestStatus, RideSharePost } from "../../data/types"
import { formatDateTime } from "../../utils/time"

function statusLabel(s: RideJoinRequestStatus) {
  if (s === "accepted") return "Accepted"
  if (s === "declined") return "Declined"
  return "Pending"
}

function statusClass(s: RideJoinRequestStatus) {
  return s === "pending" ? "hc-pill hc-pill--warn" : "hc-pill"
}

export function RideRequestsModal({
  open,
  ride,
  onClose,
  onRespond,
}: {
  open: boolean
  ride: RideSharePost | null
  onClose: () => void
  onRespond: (requestId: string, action: "accept" | "decline") => void
}) {
  const requests: RideJoinRequest[] = ride?.requests ?? []
  const pending = requests.filter((r) => r.status === "pending")

  return (
    <Modal open={open} title="Join requests" onClose={onClose}>
      {ride ? (
        <div className="hc-stack" style={{ gap: 12 }}>
          <div className="hc-card hc-card--soft">
            <div className="hc-card__title" style={{ marginTop: 0 }}>{ride.from} → {ride.to}</div>
            <div className="hc-card__meta" style={{ marginTop: 10 }}>
              <span>{formatDateTime(ride.departAt)}</span>
              <span className="hc-dot" />
              <span>{Math.max(0, ride.seatsTotal - ride.seatsTaken)} seats left</span>
            </div>
          </div>

          {requests.length === 0 ? (
            <div className="hc-card hc-card--plain">
              <div className="hc-card__title" style={{ marginTop: 0 }}>No requests yet</div>
              <div className="hc-card__body" style={{ marginTop: 8 }}>When someone requests to join, it’ll show up here.</div>
            </div>
          ) : (
            <>
              {pending.length > 0 && (
                <div className="hc-card hc-card--plain">
                  <div className="hc-card__title" style={{ marginTop: 0 }}>Pending</div>
                  <div className="hc-stack" style={{ marginTop: 12, gap: 10 }}>
                    {pending.map((r) => (
                      <div key={r.id} className="hc-card hc-card--soft">
                        <div className="hc-row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                          <div style={{ minWidth: 0 }}>
                            <div className="hc-card__title" style={{ marginTop: 0 }}>{r.requester}</div>
                            <div className="hc-subtle" style={{ marginTop: 4 }}>{formatDateTime(r.ts)}</div>
                          </div>
                          <span className={statusClass(r.status)}>{statusLabel(r.status)}</span>
                        </div>
                        <div className="hc-card__body" style={{ marginTop: 10 }}>{r.message}</div>
                        <div className="hc-row" style={{ marginTop: 12, justifyContent: "flex-end" }}>
                          <button className="hc-btn" onClick={() => onRespond(r.id, "decline")}>Decline</button>
                          <button className="hc-btn hc-btn--primary" onClick={() => onRespond(r.id, "accept")}>Accept</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="hc-card hc-card--plain">
                <div className="hc-card__title" style={{ marginTop: 0 }}>All requests</div>
                <div className="hc-stack" style={{ marginTop: 12, gap: 10 }}>
                  {requests
                    .slice()
                    .sort((a, b) => b.ts.localeCompare(a.ts))
                    .map((r) => (
                      <div key={r.id} className="hc-card hc-card--soft">
                        <div className="hc-row" style={{ justifyContent: "space-between" }}>
                          <div style={{ minWidth: 0 }}>
                            <div className="hc-card__title" style={{ marginTop: 0 }}>{r.requester}</div>
                            <div className="hc-subtle" style={{ marginTop: 4 }}>{formatDateTime(r.ts)}</div>
                          </div>
                          <span className={statusClass(r.status)}>{statusLabel(r.status)}</span>
                        </div>
                        <div className="hc-card__body" style={{ marginTop: 10 }}>{r.message}</div>
                      </div>
                    ))}
                </div>
              </div>
            </>
          )}
        </div>
      ) : null}
    </Modal>
  )
}
