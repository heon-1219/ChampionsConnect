import { useState } from "react"
import { Modal } from "../../components/Modal"
import { TextAreaField } from "../../components/Fields"
import type { RideSharePost } from "../../data/types"

export function JoinRideModal({
  open,
  ride,
  onClose,
  onSubmit,
}: {
  open: boolean
  ride: RideSharePost | null
  onClose: () => void
  onSubmit: (message: string) => void
}) {
  const [message, setMessage] = useState("Hey, mind if I join? I can meet you at the pickup spot.")

  return (
    <Modal
      open={open}
      title="Request to Join"
      onClose={() => {
        setMessage("Hey, mind if I join? I can meet you at the pickup spot.")
        onClose()
      }}
    >
      {ride && (
        <div className="hc-stack" style={{ gap: 12 }}>
          <div className="hc-card hc-card--soft">
            <div className="hc-card__title">{ride.from} → {ride.to}</div>
            <div className="hc-subtle" style={{ marginTop: 4 }}>Posted by {ride.postedBy}</div>
          </div>

          <TextAreaField
            label="Message"
            value={message}
            onChange={setMessage}
            rows={4}
          />

          <button className="hc-btn hc-btn--primary" onClick={() => onSubmit(message.trim())}>
            Send request
          </button>
        </div>
      )}
    </Modal>
  )
}
