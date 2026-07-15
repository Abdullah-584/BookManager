
const API_ROOT = import.meta.env.VITE_API_BASE || ''
const API_BASE = `${API_ROOT}/api/books`

function authHeaders() {
  try {
    const token = localStorage.getItem('authToken')
    return token ? { Authorization: `Bearer ${token}` } : {}
  } catch (e) {
    return {}
  }
}

export async function getBooks() {
  try {
    const res = await fetch(API_BASE, { headers: { ...authHeaders() } })
    if (res.ok) {
      const data = await res.json()
      return { source: 'api', books: data }
    }
  } catch (e) {
    // ignore and fallback
  }

  // Fallback to static data file (serve from public/data/books.json)
  const res2 = await fetch('/data/books.json')
  if (!res2.ok) throw new Error('Failed to fetch books')
  const data2 = await res2.json()
  return { source: 'static', books: data2 }
}

export async function createBook(book) {
  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(book),
    })
    if (res.ok) return res.json()
  } catch (e) {
    // ignore and fallback to local simulation
  }

  // Fallback: simulate creation locally (non-persistent)
  const created = { id: Date.now(), title: book.title, author: book.author }
  return created
}

export async function deleteBook(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
      headers: { ...authHeaders() },
    })
    if (res.ok) return res.json()
  } catch (e) {
    // ignore and fallback
  }

  // Fallback: simulate success (client will remove the item locally)
  return { success: true }
}
