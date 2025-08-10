export type MailFolder = "inbox" | "sent"

export type Attachment = {
  name: string
  url: string
  size?: number
}

export type MailItem = {
  id: string
  sender: string
  fromEmail?: string
  subject: string
  preview: string
  body?: string
  time: string
  unread?: boolean
  starred?: boolean
  attachments?: boolean
  attachmentsList?: Attachment[]
  folder: MailFolder
}