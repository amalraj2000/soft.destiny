// Sets the browser tab title and the meta description for the current page.
export function setMeta(title, description) {
  document.title = title
  if (!description) return
  let m = document.querySelector('meta[name="description"]')
  if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
  m.content = description
}
