import { useEffect, useRef } from "react"
import { X } from 'lucide-react'

type Props = {
  open: boolean
  onClose: () => void
  onSubmit: (payload: { email: string; password: string }) => void
}

export default function LoginDialog({ open, onClose, onSubmit }: Props) {
  const emailRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handler)
    const t = setTimeout(() => emailRef.current?.focus(), 0)
    return () => {
      window.removeEventListener("keydown", handler)
      clearTimeout(t)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      {/* Dialog */}
      <div className="absolute left-1/2 top-1/2 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="text-base font-semibold">Đăng nhập</h2>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="h-8 w-8 rounded-md hover:bg-slate-100"
          >
            <X className="mx-auto h-4 w-4" />
          </button>
        </div>

        <form
          className="space-y-4 px-4 py-4"
          onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            onSubmit({
              email: String(fd.get("email") || ""),
              password: String(fd.get("password") || ""),
            })
          }}
        >
          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="h-10 w-full rounded-md border bg-white px-3 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="text-sm font-medium">
              Mật khẩu
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="h-10 w-full rounded-md border bg-white px-3 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600/90"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  )
}