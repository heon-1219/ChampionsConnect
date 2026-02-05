import { createId } from "../utils/id"
import type { AppState, ChatMessage, ChatThread, ChatKind } from "../data/types"

function nowIso() {
  return new Date().toISOString()
}

function createThreadTitle(kind: ChatKind, title: string) {
  return kind === "event" ? title : `Taxi: ${title}`
}

export function ensureChatForReference(
  state: AppState,
  kind: ChatKind,
  referenceId: string,
  title: string,
  currentUser: string,
): AppState {
  const existing = state.chats.find((c) => c.kind === kind && c.referenceId === referenceId)
  if (existing) {
    if (existing.members.includes(currentUser)) return state
    return {
      ...state,
      chats: state.chats.map((c) => (c.id === existing.id ? { ...c, members: [...c.members, currentUser] } : c)),
    }
  }

  const starter: ChatMessage[] = [
    {
      id: createId("m"),
      sender: "System",
      text: "You joined the chat. Be respectful and coordinate safely.",
      ts: nowIso(),
    },
  ]

  const thread: ChatThread = {
    id: createId("chat"),
    kind,
    referenceId,
    title: createThreadTitle(kind, title),
    members: [currentUser],
    messages: starter,
  }

  return { ...state, chats: [thread, ...state.chats] }
}

export function sendChatMessage(state: AppState, chatId: string, text: string, sender: string): AppState {
  const ts = nowIso()
  return {
    ...state,
    chats: state.chats.map((c) => {
      if (c.id !== chatId) return c
      const next: ChatMessage = { id: createId("m"), sender, text, ts }
      return { ...c, messages: [...c.messages, next] }
    }),
  }
}

export function leaveChat(state: AppState, chatId: string): AppState {
  return { ...state, chats: state.chats.filter((c) => c.id !== chatId) }
}
