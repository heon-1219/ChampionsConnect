import type { CSSProperties, ReactNode } from "react"

type IconProps = {
  size?: number
  className?: string
  style?: CSSProperties
}

function SvgWrap({ children, size = 22, className, style }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function IconHome(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-7h6v7" />
    </SvgWrap>
  )
}

export function IconCalendar(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M8 3v3" />
      <path d="M16 3v3" />
      <path d="M4 7h16" />
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M8 11h4" />
      <path d="M8 15h8" />
    </SvgWrap>
  )
}

export function IconChat(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 2 2-5V7a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4z" />
    </SvgWrap>
  )
}

export function IconCar(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M5 16l-1-4 2-6h12l2 6-1 4" />
      <path d="M6 16h12" />
      <circle cx="7" cy="16.5" r="1.5" />
      <circle cx="17" cy="16.5" r="1.5" />
      <path d="M7 10h10" />
    </SvgWrap>
  )
}

export function IconBell(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M18 8a6 6 0 10-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
      <path d="M10.5 19a1.5 1.5 0 0 0 3 0" />
    </SvgWrap>
  )
}

export function IconMail(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" />
    </SvgWrap>
  )
}

export function IconUser(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="8" r="4" />
    </SvgWrap>
  )
}

export function IconPlus(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </SvgWrap>
  )
}

export function IconArrowLeft(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <path d="M15 18l-6-6 6-6" />
    </SvgWrap>
  )
}

export function IconHelp(props: IconProps) {
  return (
    <SvgWrap {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.2a2.6 2.6 0 0 1 5 1c0 1.7-1.8 2.1-2.4 2.9-.3.4-.4.7-.4 1.4" />
      <path d="M12 17h.01" />
    </SvgWrap>
  )
}
