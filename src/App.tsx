import { useMemo, useState } from "react"
import Topbar from "./components/topbar"
import Sidebar from "./components/sidebar"
import FiltersBar from "./components/FiltersBar"
import MailList from "./components/MailList"
import ComposePanel from "./components/ComposePanel"
import MailDetail from "./components/MailDetail"
import LoginDialog from "./components/LoginDialog"
import { INITIAL_MAILS } from "./data"
import type { MailFolder, MailItem } from "./types"

export default function App() {
  const [folder, setFolder] = useState<MailFolder>("inbox")
  const [query, setQuery] = useState("")
  const [onlyUnread, setOnlyUnread] = useState(false)
  const [onlyHasAttachments, setOnlyHasAttachments] = useState(false)
  const [sort, setSort] = useState<"newest" | "oldest">("newest")
  const [mails, setMails] = useState<MailItem[]>(INITIAL_MAILS)
  const [composeOpen, setComposeOpen] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loginOpen, setLoginOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = mails.filter((m) => m.folder === folder)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (m) =>
          m.sender.toLowerCase().includes(q) ||
          m.subject.toLowerCase().includes(q) ||
          m.preview.toLowerCase().includes(q) ||
          (m.body || "").toLowerCase().includes(q)
      )
    }
    if (onlyUnread) list = list.filter((m) => m.unread)
    if (onlyHasAttachments) list = list.filter((m) => (m.attachmentsList?.length || 0) > 0 || m.attachments)
    if (sort === "newest") list = [...list].reverse()
    return list
  }, [mails, folder, query, onlyUnread, onlyHasAttachments, sort])

  const counts = useMemo(
    () => ({
      inbox: mails.filter((m) => m.folder === "inbox").length,
      sent: mails.filter((m) => m.folder === "sent").length
    }),
    [mails]
  )

  function toggleStar(id: string) {
    setMails((prev) => prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)))
  }

  function handleSend(data: { to: string; subject: string; body: string }) {
    setMails((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        sender: "Tôi",
        subject: data.subject || "(Không tiêu đề)",
        preview: data.body.slice(0, 80),
        time: "Vừa xong",
        attachments: false,
        folder: "sent",
        body: data.body,
        fromEmail: userEmail || "me@example.com"
      }
    ])
    setComposeOpen(false)
  }

  const currentMail = selectedId ? mails.find((m) => m.id === selectedId) || null : null

  return (
    <main className="h-screen w-screen bg-white flex flex-col">
      {/* Topbar */}
      <div className="border-b">
        <Topbar
          query={query}
          onQueryChange={setQuery}
          userEmail={userEmail}
          onLoginClick={() => setLoginOpen(true)}
        />
      </div>

      {/* Layout chính */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r px-4 py-6 overflow-y-auto">
          <Sidebar
            counts={counts}
            folder={folder}
            onSelectFolder={(f) => {
              setFolder(f)
              setSelectedId(null)
            }}
            onCompose={() => setComposeOpen(true)}
          />
        </aside>

        {/* Content */}
        <section className="flex-1 flex flex-col px-6 py-6 overflow-hidden">
          {!currentMail ? (
            <>
              <FiltersBar
                onlyUnread={onlyUnread}
                onToggleUnread={() => setOnlyUnread((v) => !v)}
                onlyHasAttachments={onlyHasAttachments}
                onToggleAttachments={() => setOnlyHasAttachments((v) => !v)}
                sort={sort}
                onChangeSort={setSort}
              />
              <div className="flex-1 overflow-y-auto">
                <MailList
                  items={filtered}
                  onToggleStar={toggleStar}
                  onSelectMail={(id) => {
                    setSelectedId(id)
                    setMails((prev) =>
                      prev.map((m) =>
                        m.id === id ? { ...m, unread: false } : m
                      )
                    )
                  }}
                />
              </div>
            </>
          ) : (
            <MailDetail
              mail={currentMail}
              onBack={() => setSelectedId(null)}
              onSendReply={({ body }) => {
                setMails((prev) => [
                  ...prev,
                  {
                    id: String(Date.now()),
                    sender: "Tôi",
                    subject: `Trả lời: ${currentMail.subject}`,
                    preview: body.slice(0, 80),
                    time: "Vừa xong",
                    attachments: false,
                    folder: "sent",
                    body,
                    fromEmail: userEmail || "me@example.com",
                  },
                ])
                alert("Đã gửi trả lời (demo)")
              }}
            />
          )}
        </section>
      </div>

      {/* Compose & Login */}
      <ComposePanel
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        onSend={handleSend}
      />
      <LoginDialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSubmit={({ email }) => {
          setUserEmail(email)
          setLoginOpen(false)
        }}
      />
    </main>
  )
}
