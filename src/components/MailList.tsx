import { Paperclip, Star, StarOff } from 'lucide-react'
import type { MailItem } from "../types"

type Props = {
  items: MailItem[]
  onToggleStar: (id: string) => void
  onSelectMail: (id: string) => void
}

export default function MailList({ items, onToggleStar, onSelectMail }: Props) {
  return (
    <div className="mt-4 rounded-2xl border border-slate-200 shadow-sm"> {/* Thêm mt-4 */}
      <ul className="divide-y divide-slate-100"> {/* Thêm màu chia line nhẹ hơn */}
        {items.map((m) => (
          <li
            key={m.id}
            className="grid cursor-pointer grid-cols-[1.9rem_1fr_auto] items-center gap-3 px-5 py-5 hover:bg-slate-50 transition-colors"
            onClick={() => onSelectMail(m.id)}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[12px] font-semibold">
              {m.sender
                .split(" ")
                .slice(0, 2)
                .map((p) => p[0])
                .join("")
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`truncate text-sm ${m.unread ? "font-semibold" : "font-medium"}`}>{m.sender}</span>
                <span className="text-slate-400">・</span>
                <span className={`truncate text-sm ${m.unread ? "font-semibold" : ""}`}>{m.subject}</span>
              </div>
              <p className="truncate text-[13px] text-slate-500">{m.preview}</p>
            </div>

            <div className="flex items-center gap-3 pl-2" onClick={(e) => e.stopPropagation()}>
              {(m.attachmentsList && m.attachmentsList.length > 0) || m.attachments ? (
                <Paperclip className="h-4 w-4 text-slate-400" />
              ) : (
                <span className="h-4 w-4" />
              )}
              <span className="whitespace-nowrap text-xs text-slate-500">{m.time}</span>
              <button
                className="text-slate-500 transition-colors hover:text-yellow-500"
                onClick={() => onToggleStar(m.id)}
                aria-label={m.starred ? "Bỏ gắn sao" : "Gắn sao"}
              >
                {m.starred ? <Star className="h-5 w-5 fill-yellow-400 text-yellow-500" /> : <StarOff className="h-5 w-5" />}
              </button>
            </div>
          </li>
        ))}

        {items.length === 0 && (
          <li className="p-8 text-center text-sm text-slate-500">
            Không có thư nào phù hợp bộ lọc hiện tại.
          </li>
        )}
      </ul>
    </div>
  )
}
