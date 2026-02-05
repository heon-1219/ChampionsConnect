import { useEffect } from "react"

export type ToastState = { open: boolean; message: string }

export function Toast({ state, onClose }: { state: ToastState; onClose: () => void }) {
  useEffect(() => {
    if (!state.open) return
    const id = window.setTimeout(() => onClose(), 2200)
    return () => window.clearTimeout(id)
  }, [onClose, state.open])

  return (
    <div className={"hc-toast" + (state.open ? " hc-toast--open" : "")} role="status" aria-live="polite">
      {state.message}
    </div>
  )
}
