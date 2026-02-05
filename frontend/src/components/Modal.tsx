import { useEffect, type ReactNode } from "react"

type ModalProps = {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
}

export function Modal({ open, title, children, onClose }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onClose, open])

  if (!open) return null

  return (
    <div className="hc-modal" role="dialog" aria-modal="true" aria-label={title}>
      <button className="hc-modal__backdrop" onClick={onClose} aria-label="Close" />
      <div className="hc-modal__panel">
        <div className="hc-modal__header">
          <div className="hc-modal__title">{title}</div>
          <button className="hc-iconBtn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>
        <div className="hc-modal__content">{children}</div>
      </div>
    </div>
  )
}
