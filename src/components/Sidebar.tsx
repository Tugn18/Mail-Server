import { Inbox, Pencil, Send } from "lucide-react"
import type { MailFolder } from "../types"

type Props = {
  counts: { inbox: number; sent: number }
  folder: MailFolder
  onSelectFolder: (f: MailFolder) => void
  onCompose: () => void
}

export default function Sidebar({ counts, folder, onSelectFolder, onCompose }: Props) {
  const Item = (f: MailFolder, label: string, Icon: any, count: number) => {
    const active = folder === f
    return (
      <button
        onClick={() => onSelectFolder(f)}
        className={`flex items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors
          ${active
            ? "bg-gray-100 text-gray-900 font-medium"
            : "bg-white text-gray-800 hover:bg-gray-50 border border-gray-300"}`}
      >
        <span className="inline-flex items-center gap-2">
          <Icon className={`h-4 w-4 ${active ? "text-gray-900" : "text-gray-500"}`} />
          {label}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs
            ${active ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-700"}`}
        >
          {count}
        </span>
      </button>
    )
  }

  return (
    <aside className="space-y-4">
      <button
        onClick={onCompose}
        className="w-full rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-900 hover:bg-emerald-200"
      >
        <span className="inline-flex items-center gap-2">
          <Pencil className="h-4 w-4" /> Soạn thư
        </span>
      </button>

      <div>
        <div className="mb-2 text-xs font-medium text-slate-500">Thư</div>
        <nav className="grid gap-1">
          {Item("inbox", "Hộp thư đến", Inbox, counts.inbox)}
          {Item("sent", "Đã gửi", Send, counts.sent)}
        </nav>
      </div>
    </aside>
  )
}
