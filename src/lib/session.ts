export function getSessionId(): string {
  let id = localStorage.getItem('session_id')
  if (!id) {
    id = Math.random().toString(36).slice(2, 14)
    localStorage.setItem('session_id', id)
  }
  return id
}