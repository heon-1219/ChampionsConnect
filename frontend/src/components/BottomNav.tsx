import type { TabKey } from "../data/types"
import { IconCalendar, IconCar, IconChat, IconHelp, IconHome } from "./Icons"
import type { ReactNode } from "react"

const tabs: { key: TabKey; label: string; icon: (p: { size?: number }) => ReactNode }[] = [
  { key: "home", label: "Home", icon: (p) => <IconHome {...p} /> },
  { key: "events", label: "Events", icon: (p) => <IconCalendar {...p} /> },
  { key: "chats", label: "Chats", icon: (p) => <IconChat {...p} /> },
  { key: "taxi", label: "Taxi", icon: (p) => <IconCar {...p} /> },
  { key: "help", label: "Help", icon: (p) => <IconHelp {...p} /> },
]

export function BottomNav({ active, onChange }: { active: TabKey; onChange: (k: TabKey) => void }) {
  return (
    <nav className="hc-bottomNav" aria-label="Bottom navigation">
      {tabs.map((t) => {
        const selected = t.key === active
        return (
          <button
            key={t.key}
            className={"hc-bottomNav__item" + (selected ? " hc-bottomNav__item--active" : "")}
            onClick={() => onChange(t.key)}
            aria-label={t.label}
            aria-current={selected ? "page" : undefined}
          >
            <div className="hc-bottomNav__icon">{t.icon({ size: 22 })}</div>
            <div className="hc-bottomNav__label">{t.label}</div>
          </button>
        )
      })}
    </nav>
  )
}
