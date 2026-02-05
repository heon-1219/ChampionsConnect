import { useEffect, useMemo, useRef, useState } from "react"
import type { ChatThread } from "../../data/types"
import { formatTimeShort } from "../../utils/time"

export function ChatThreadView({
  thread,
  currentUser,
  onSend,
}: {
  thread: ChatThread
  currentUser: string
  onSend: (chatId: string, text: string) => void
}) {
  const [text, setText] = useState("")
  const endRef = useRef<HTMLDivElement | null>(null)

  const messages = useMemo(() => thread.messages, [thread.messages])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages.length])

  function send() {
    const trimmed = text.trim()
    if (!trimmed) return
    onSend(thread.id, trimmed)
    setText("")
  }

  return (
    <div className="hc-chat">
      <div className="hc-chat__messages">
        {messages.map((m) => {
          const mine = m.sender === currentUser
          return (
            <div key={m.id} className={"hc-bubbleRow" + (mine ? " hc-bubbleRow--mine" : "")}
>
              <div className={"hc-bubble" + (mine ? " hc-bubble--mine" : "")}
>
                {!mine && <div className="hc-bubble__sender">{m.sender}</div>}
                <div>{m.text}</div>
                <div className="hc-bubble__time">{formatTimeShort(m.ts)}</div>
              </div>
            </div>
          )
        })}
        <div ref={endRef} />
      </div>

      <div className="hc-chat__composer">
        <input
          className="hc-input"
          value={text}
          placeholder="Message"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send()
          }}
          aria-label="Chat message"
        />
        <button className="hc-btn hc-btn--primary" onClick={send} aria-label="Send message">
          Send
        </button>
      </div>
    </div>
  )
}
