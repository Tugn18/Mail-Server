import { ArrowLeft, Download, Paperclip, Send, X } from 'lucide-react'
import type { Attachment, MailItem } from "../types"
import { formatBytes } from "../utils"
import { useRef, useState } from "react"

type ReplyFile = { id: string; file: File; url: string }

type Props = {
  mail: MailItem
  onBack: () => void
  onSendReply: (payload: { body: string; files: File[] }) => void
}

export default function MailDetail({ mail, onBack, onSendReply }: Props) {
  const [reply, setReply] = useState("")
  const [files, setFiles] = useState<ReplyFile[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)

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

  return (
    <div className="space-y-4">
      <div className="rounded-xl border">
        <div className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-2">
            <button
              className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-slate-100"
              onClick={onBack}
              aria-label="Quay lại"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <h1 className="text-xl font-semibold">{mail.subject}</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[12px] font-medium">
              {mail.sender
                .split(" ")
                .slice(0, 2)
                .map((p) => p[0])
                .join("")
                .toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">{mail.sender}</span>
                {mail.fromEmail && <span className="truncate text-sm text-slate-500">{`<${mail.fromEmail}>`}</span>}
                <span className="text-slate-400">・</span>
                <span className="text-xs text-slate-500">{mail.time}</span>
              </div>

              <div className="mt-3 whitespace-pre-wrap text-[13px] leading-6">{mail.body || mail.preview}</div>

              {(mail.attachmentsList?.length || 0) > 0 && (
                <div className="mt-4 rounded-lg border bg-slate-50 p-3">
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <Paperclip className="h-4 w-4" />
                    Tệp đính kèm
                  </div>
                  <ul className="grid gap-2 md:grid-cols-2">
                    {mail.attachmentsList!.map((att: Attachment) => (
                      <li
                        key={att.url + att.name}
                        className="flex items-center justify-between rounded-md border bg-white px-3 py-2"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm">{att.name}</div>
                          {att.size ? <div className="text-xs text-slate-500">{formatBytes(att.size)}</div> : null}
                        </div>
                        <a
                          href={att.url}
                          download={att.name}
                          className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs hover:bg-slate-100"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Tải xuống
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reply */}
        <div className="border-t bg-slate-50/50">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              onSendReply({ body: reply, files: files.map((f) => f.file) })
              files.forEach((f) => URL.revokeObjectURL(f.url))
              setFiles([])
              setReply("")
            }}
          >
            <div className="flex items-center justify-between px-4 pt-3">
              <div className="text-sm font-medium text-emerald-700">↩ Trả lời</div>
              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => addFiles(e.target.files)}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-slate-100"
                >
                  <Paperclip className="h-4 w-4" /> Đính kèm
                </button>
              </div>
            </div>

            {files.length > 0 && (
              <div className="px-4 pt-2">
                <ul className="flex flex-wrap items-center gap-2">
                  {files.map((f) => (
                    <li key={f.id} className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs">
                      <span className="truncate max-w-[180px]">{f.file.name}</span>
                      <a href={f.url} download={f.file.name} title="Tải xuống" className="opacity-80 hover:opacity-100">
                        <Download className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => removeFile(f.id)}
                        className="opacity-80 hover:opacity-100"
                        title="Xóa"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="px-4 pb-4 pt-2">
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Nhập nội dung trả lời..."
                className="min-h-[140px] w-full resize-y rounded-md border bg-white p-3 text-sm"
              />
            </div>

            <div className="flex items-center justify-end gap-2 border-t bg-white px-4 py-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm text-white hover:bg-emerald-600/90"
              >
                <Send className="h-4 w-4" />
                Gửi
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}