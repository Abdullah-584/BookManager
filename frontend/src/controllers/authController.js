
const API_ROOT = import.meta.env.VITE_API_BASE || ''
const AUTH_LOGIN = `${API_ROOT}/api/auth/login`
const AUTH_REGISTER = `${API_ROOT}/api/auth/register`

function readLocalUsers() {
  try {
    const raw = localStorage.getItem('localUsers')
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

function saveLocalUser(user) {
  try {
    const users = readLocalUsers()
    users.push(user)
    localStorage.setItem('localUsers', JSON.stringify(users))
  } catch (e) {}
}

export async function login({ username, password }) {
  // Try backend auth endpoint first
  try {
    const res = await fetch(AUTH_LOGIN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    if (res.ok) {
      const data = await res.json()
      if (data.token) localStorage.setItem('authToken', data.token)
      if (data.user) {
        try {
          localStorage.setItem('authUser', JSON.stringify(data.user))
        } catch (e) {}
      }
      return data
    }
  } catch (e) {
    // fallthrough to json data fallback
  }
  // Fallback: check local stored users first
  try {
    const local = readLocalUsers()
    const foundLocal = (local || []).find(
      (u) => u.username === username && u.password === password,
    )
    if (foundLocal) {
      const fakeToken = `local-${Date.now()}`
      const user = { id: foundLocal.id || null, name: foundLocal.name || foundLocal.username }
      localStorage.setItem('authToken', fakeToken)
      try {
        localStorage.setItem('authUser', JSON.stringify(user))
      } catch (e) {}
      return { token: fakeToken, user }
    }
  } catch (e) {}

  // Fallback: try to authenticate against static users file at /data/users.json
  try {
    const res = await fetch('/data/users.json')
    if (!res.ok) throw new Error('No local users data')
    const users = await res.json()
    const found = (users || []).find(
      (u) => u.username === username && u.password === password,
    )
    if (!found) throw new Error('Login failed')
    const fakeToken = `local-${Date.now()}`
    const user = { id: found.id || null, name: found.name || found.username }
    localStorage.setItem('authToken', fakeToken)
    try {
      localStorage.setItem('authUser', JSON.stringify(user))
    } catch (e) {}
    return { token: fakeToken, user }
  } catch (err) {
    throw new Error('Login failed')
  }
}

export async function register({ username, password, name }) {
  // Try backend register endpoint first
  try {
    const res = await fetch(AUTH_REGISTER, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, name }),
    })
    if (res.ok) {
      const data = await res.json()
      if (data.token) localStorage.setItem('authToken', data.token)
      if (data.user) {
        try {
          localStorage.setItem('authUser', JSON.stringify(data.user))
        } catch (e) {}
      }
      return data
    }
  } catch (e) {
    // fallback to local registration
  }

  // Fallback: persist to localStorage `localUsers`
  try {
    const users = readLocalUsers()
    const exists = users.find((u) => u.username === username)
    if (exists) throw new Error('User already exists')
    const newUser = { id: Date.now(), username, password, name }
    saveLocalUser(newUser)
    const fakeToken = `local-${Date.now()}`
    const user = { id: newUser.id, name: name || username }
    localStorage.setItem('authToken', fakeToken)
    try {
      localStorage.setItem('authUser', JSON.stringify(user))
    } catch (e) {}
    return { token: fakeToken, user }
  } catch (err) {
    throw new Error('Registration failed')
  }
}

export function logout() {
  localStorage.removeItem('authToken')
  localStorage.removeItem('authUser')
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem('authUser')
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

export function getAuthToken() {
  return localStorage.getItem('authToken')
}
