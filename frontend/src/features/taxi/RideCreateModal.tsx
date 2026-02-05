import { useMemo, useState } from "react"
import { Field, TextAreaField } from "../../components/Fields"
import { Modal } from "../../components/Modal"
import { createId } from "../../utils/id"
import type { RideSharePost } from "../../data/types"

function toLocalDateTimeValue(iso: string) {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function fromLocalDateTimeValue(v: string) {
  const d = new Date(v)
  return d.toISOString()
}

export function RideCreateModal({
  open,
  onClose,
  onCreate,
  currentUser,
}: {
  open: boolean
  onClose: () => void
  onCreate: (ride: RideSharePost) => void
  currentUser: string
}) {
  const defaultDepart = useMemo(() => new Date(Date.now() + 1000 * 60 * 30).toISOString(), [])

  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [departLocal, setDepartLocal] = useState(toLocalDateTimeValue(defaultDepart))
  const [seatsTotal, setSeatsTotal] = useState("3")
  const [notes, setNotes] = useState("Splitting taxi fare. Please be on time.")

  const canSubmit = from.trim().length >= 3 && to.trim().length >= 3

  function reset() {
    setFrom("")
    setTo("")
    setDepartLocal(toLocalDateTimeValue(defaultDepart))
    setSeatsTotal("3")
    setNotes("Splitting taxi fare. Please be on time.")
  }

  function submit() {
    const seats = Math.max(1, Math.min(6, Number(seatsTotal || 1)))

    onCreate({
      id: createId("ride"),
      from: from.trim(),
      to: to.trim(),
      departAt: fromLocalDateTimeValue(departLocal),
      seatsTotal: seats,
      seatsTaken: 0,
      postedBy: currentUser,
      notes: notes.trim(),
      requests: [],
    })

    reset()
    onClose()
  }

  return (
    <Modal
      open={open}
      title="Post a Ride"
      onClose={() => {
        reset()
        onClose()
      }}
    >
      <div className="hc-form">
        <Field label="Departing from" value={from} onChange={setFrom} placeholder="e.g., Main PX" />
        <Field label="Arriving to" value={to} onChange={setTo} placeholder="e.g., Seoul Station" />
        <Field label="Depart time" value={departLocal} onChange={setDepartLocal} type="datetime-local" />
        <Field label="Seats available" value={seatsTotal} onChange={setSeatsTotal} type="number" min={1} max={6} />
        <TextAreaField label="Notes" value={notes} onChange={setNotes} rows={3} />

        <button className="hc-btn hc-btn--primary" disabled={!canSubmit} onClick={submit}>
          Post ride
        </button>
      </div>
    </Modal>
  )
}
