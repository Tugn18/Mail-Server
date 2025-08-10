export function initials(name: string) {
  const parts = name.split(" ").filter(Boolean)
  return parts.slice(0, 2).map(p => p[0]).join("").toUpperCase()
}

export function formatBytes(bytes?: number) {
  if (!bytes || bytes <= 0) return ""
  const sizes = ["B", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
}