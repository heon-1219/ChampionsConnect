export type TabKey = "home" | "events" | "chats" | "taxi" | "help"

export type OfficialEvent = {
  id: string
  title: string
  tag: string
  when: string
  where: string
  details: string
  accent: "blue" | "purple" | "green" | "orange"
}

export type CommunityEvent = {
  id: string
  eventName: string
  title: string
  when: string
  location: string
  howToGetThere: string
  details: string
  maxPeople: number
  attendingNow: number
  createdBy: string
}

export type RideSharePost = {
  id: string
  from: string
  to: string
  departAt: string
  seatsTotal: number
  seatsTaken: number
  postedBy: string
  notes: string
  requests: RideJoinRequest[]
}

export type RideJoinRequestStatus = "pending" | "accepted" | "declined"

export type RideJoinRequest = {
  id: string
  requester: string
  message: string
  ts: string
  status: RideJoinRequestStatus
}

export type ChatKind = "event" | "ride"

export type ChatMessage = {
  id: string
  sender: string
  text: string
  ts: string
}

export type ChatThread = {
  id: string
  kind: ChatKind
  referenceId: string
  title: string
  members: string[]
  messages: ChatMessage[]
}

export type NotificationItem = {
  id: string
  title: string
  body: string
  ts: string
  unread: boolean
}

export type UserProfile = {
  nickname: string
  age: number
  bio: string
}

export type AppState = {
  profile: UserProfile
  events: CommunityEvent[]
  rides: RideSharePost[]
  chats: ChatThread[]
  notifications: NotificationItem[]
}
