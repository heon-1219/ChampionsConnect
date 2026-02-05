import type { ChatThread } from "../../data/types"
import { formatTimeShort } from "../../utils/time"

export function Chats({
  chats,
  activeChatId,
  onOpen,
}: {
  chats: ChatThread[]
  activeChatId: string | null
  onOpen: (chatId: string) => void
}) {
  return (
    <div className="hc-screen">
      <div className="hc-sectionHeader">
        <div>
          <div className="hc-h1">Chats</div>
          <div className="hc-subtle">Group chats for joined events and rideshares</div>
        </div>
      </div>

      <div className="hc-stack">
        {chats.length === 0 && (
          <div className="hc-card hc-card--plain">
            <div className="hc-card__title">No chats yet</div>
            <div className="hc-card__body">Join an event or rideshare to get added to a chat.</div>
          </div>
        )}

        {chats.map((chat) => {
          const last = chat.messages[chat.messages.length - 1]
          const isActive = chat.id === activeChatId
          return (
            <button
              key={chat.id}
              className={"hc-card hc-card--plain hc-cardBtn" + (isActive ? " hc-card--selected" : "")}
              onClick={() => onOpen(chat.id)}
              aria-label={`Open chat ${chat.title}`}
            >
              <div className="hc-row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ minWidth: 0, textAlign: "left" }}>
                  <div className="hc-card__title">{chat.title}</div>
                  <div className="hc-subtle" style={{ marginTop: 4 }}>
                    {chat.kind === "event" ? "Event chat" : "Taxi chat"} • {chat.members.length} members
                  </div>
                </div>
                {last && <div className="hc-subtle">{formatTimeShort(last.ts)}</div>}
              </div>
              {last && (
                <div className="hc-card__body" style={{ marginTop: 10, textAlign: "left" }}>
                  <b>{last.sender}:</b> {last.text}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
