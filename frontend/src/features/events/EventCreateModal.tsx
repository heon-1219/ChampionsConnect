import { useMemo, useState } from "react"
import { Field, TextAreaField } from "../../components/Fields"
import { Modal } from "../../components/Modal"
import { createId } from "../../utils/id"
import type { CommunityEvent } from "../../data/types"

function toLocalDateTimeValue(iso: string) {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function fromLocalDateTimeValue(v: string) {
  // Interpret as local time, store ISO
  const d = new Date(v)
  return d.toISOString()
}

export function EventCreateModal({
  open,
  onClose,
  onCreate,
  currentUser,
}: {
  open: boolean
  onClose: () => void
  onCreate: (evt: CommunityEvent) => void
  currentUser: string
}) {
  const defaultWhen = useMemo(() => new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(), [])

  const [eventName, setEventName] = useState("")
  const [title, setTitle] = useState("")
  const [whenLocal, setWhenLocal] = useState(toLocalDateTimeValue(defaultWhen))
  const [location, setLocation] = useState("")
  const [howToGetThere, setHowToGetThere] = useState("")
  const [details, setDetails] = useState("")
  const [maxPeople, setMaxPeople] = useState("8")
  const [attendingNow, setAttendingNow] = useState("1")

  const canSubmit = eventName.trim().length >= 3 && title.trim().length >= 3 && location.trim().length >= 3

  function reset() {
    setEventName("")
    setTitle("")
    setWhenLocal(toLocalDateTimeValue(defaultWhen))
    setLocation("")
    setHowToGetThere("")
    setDetails("")
    setMaxPeople("8")
    setAttendingNow("1")
  }

  function submit() {
    const max = Math.max(1, Number(maxPeople || 1))
    const attending = Math.min(max, Math.max(0, Number(attendingNow || 0)))

    onCreate({
      id: createId("evt"),
      eventName: eventName.trim(),
      title: title.trim(),
      when: fromLocalDateTimeValue(whenLocal),
      location: location.trim(),
      howToGetThere: howToGetThere.trim(),
      details: details.trim(),
      maxPeople: max,
      attendingNow: attending,
      createdBy: currentUser,
    })
    reset()
    onClose()
  }

  return (
    <Modal open={open} title="Create Event" onClose={() => {
      reset()
      onClose()
    }}>
      <div className="hc-form">
        <Field label="Event Name" value={eventName} onChange={setEventName} placeholder="e.g., UMT-led BSRT Meetup" />
        <Field label="Title / Tagline" value={title} onChange={setTitle} placeholder="e.g., discussion + dinner" />
        <Field label="When" value={whenLocal} onChange={setWhenLocal} type="datetime-local" />
        <Field label="Location" value={location} onChange={setLocation} placeholder="Where are we meeting?" />
        <TextAreaField
          label="How to get there"
          value={howToGetThere}
          onChange={setHowToGetThere}
          placeholder="Subway / walking directions, meetup spot, etc."
          rows={3}
        />
        <TextAreaField
          label="Details"
          value={details}
          onChange={setDetails}
          placeholder="Rules, plan, what to bring, etc."
          rows={4}
        />
        <div className="hc-grid2">
          <Field
            label="Max people invited"
            value={maxPeople}
            onChange={setMaxPeople}
            type="number"
            min={1}
            max={99}
          />
          <Field
            label="Attending now"
            value={attendingNow}
            onChange={setAttendingNow}
            type="number"
            min={0}
            max={99}
          />
        </div>

        <button className="hc-btn hc-btn--primary" disabled={!canSubmit} onClick={submit}>
          Create event
        </button>
      </div>
    </Modal>
  )
}
