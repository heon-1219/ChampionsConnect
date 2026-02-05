import { IconBell, IconUser } from "./Icons"
import type { ReactNode } from "react"

export function TopBar({
  title,
  logoSrc,
  logoAlt,
  left,
  onProfile,
  onNotifications,
  unreadCount,
}: {
  title: string
  logoSrc?: string
  logoAlt?: string
  left?: ReactNode
  onProfile: () => void
  onNotifications: () => void
  unreadCount: number
}) {
  return (
    <header className="hc-topBar">
      <div className="hc-topBar__left">
        {left ? <div className="hc-topBar__side">{left}</div> : null}
        <div className="hc-topBar__brand" aria-label={title}>
          {logoSrc ? <img className="hc-topBar__logo" src={logoSrc} alt={logoAlt ?? ""} /> : null}
          <div className="hc-topBar__title">{title}</div>
        </div>
      </div>

      <div className="hc-topBar__right">
        <button className="hc-iconBtn" onClick={onProfile} aria-label="My profile">
          <IconUser size={22} />
        </button>
        <button className="hc-iconBtn" onClick={onNotifications} aria-label="Notifications">
          <IconBell size={22} />
          {unreadCount > 0 && <span className="hc-badge" aria-label={`${unreadCount} unread`} />}
        </button>
      </div>
    </header>
  )
}
