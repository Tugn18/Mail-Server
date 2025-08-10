import { Maximize2, Minimize2, Minus, Paperclip, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from "react"

type ComposeData = { to: string; subject: string; body: string }
type ComposeMode = "minimized" | "docked" | "maximized"
type ReplyFile = { id: string; file: File; url: string }

type Props = {
  open: boolean
  onClose: () => void
  onSend: (data: ComposeData) => void
}

export default function ComposePanel({ open, onClose, onSend }: Props) {
  const [mode, setMode] = useState<ComposeMode>("docked")
  const [files, setFiles] = useState<ReplyFile[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (open) setMode("docked")
  }, [open])

  if (!open) return null

  const addFiles = (list: FileList | null) => {
    if (!list) return
    const items: ReplyFile[] = []
    Array.from(list).forEach((f) => {
      const url = URL.createObjectURL(f)
      items.push({ id: `${f.name}-${f.size}-${Math.random()}`, file: f, url })
    })
    setFiles((prev) => [...prev, ...items])
  }

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const t = prev.find((f) => f.id === id)
      if (t) URL.revokeObjectURL(t.url)
      return prev.filter((f) => f.id !== id)
    })
  }

  // Docked panel (góc dưới phải)
  const Docked = () => (
    <div className="fixed bottom-4 right-4 z-40 w-[95vw] max-w-2xl rounded-lg border bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="text-sm font-medium">Thư mới</div>
        <div className="flex items-center gap-1">
          <button className="h-8 w-8 rounded-md hover:bg-gray-100" onClick={() => setMode("minimized")}>
            <Minus className="h-4 w-4" />
          </button>
          <button className="h-8 w-8 rounded-md hover:bg-gray-100" onClick={() => setMode("maximized")}>
            <Maximize2 className="h-4 w-4" />
          </button>
          <button className="h-8 w-8 rounded-md bg-white text-black border hover:bg-gray-100" onClick={onClose}>
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
      <ComposeForm />
    </div>
  )

  // Minimized panel
  const Minimized = () => (
    <button
      onClick={() => setMode("docked")}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border bg-white px-4 py-2 shadow-lg hover:bg-gray-100"
    >
      <span className="text-sm font-medium">Thư mới</span>
      <div className="h-2 w-2 rounded-full bg-emerald-500" />
    </button>
  )

  // Maximized panel 
  const Maximized = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-[80vw] h-[90vh] rounded-lg shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b">
          <div className="text-sm font-medium">Thư mới</div>
          <div className="flex items-center gap-1">
            <button
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-100"
              onClick={() => setMode("minimized")}
              title="Thu nhỏ"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-100"
              onClick={() => setMode("docked")}
              title="Thu gọn về góc"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
            <button
              className="h-8 w-8 flex items-center justify-center rounded-md bg-white text-black border hover:bg-gray-100"
              onClick={onClose}
              title="Đóng"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Nội dung form */}
        <div className="flex-1 overflow-auto">
          <ComposeForm toolbar />
        </div>
      </div>
    </div>
  )

  // Form soạn thư
  function ComposeForm({ toolbar = false }: { toolbar?: boolean }) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const fd = new FormData(e.currentTarget as HTMLFormElement)
          onSend({
            to: String(fd.get("to") || ""),
            subject: String(fd.get("subject") || ""),
            body: String(fd.get("body") || "")
          })
          files.forEach((f) => URL.revokeObjectURL(f.url))
          setFiles([])
        }}
        className={`space-y-3 ${toolbar ? "p-4" : "px-4 py-3"}`}
      >
        <input name="to" placeholder="Đến" className="w-full rounded-md border p-2 text-sm" />
        <input name="subject" placeholder="Tiêu đề" className="w-full rounded-md border p-2 text-sm" />
        <textarea name="body" placeholder="Nội dung" className="min-h-[300px] w-full rounded-md border p-3 text-sm" />

        {files.length > 0 && (
          <ul className="flex flex-wrap items-center gap-2">
            {files.map((f) => (
              <li key={f.id} className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs">
                <span className="truncate max-w-[180px]">{f.file.name}</span>
                <a href={f.url} download={f.file.name} className="opacity-80 hover:opacity-100">⬇</a>
                <button type="button" onClick={() => removeFile(f.id)} className="opacity-80 hover:opacity-100">
                  <X className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm text-white hover:bg-emerald-600/90"
            >
              <Send className="h-4 w-4" /> Gửi
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={(e) => addFiles(e.target.files)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100"
            >
              <Paperclip className="h-4 w-4" /> Đính kèm
            </button>
          </div>
          
        </div>
      </form>
    )
  }

  return (
    <>
      {mode === "minimized" && <Minimized />}
      {mode === "docked" && <Docked />}
      {mode === "maximized" && <Maximized />}
    </>
  )
}
