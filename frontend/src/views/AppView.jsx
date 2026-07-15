import { useEffect, useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import '../App.css'
import { getBooks, createBook, deleteBook } from '../controllers/bookController'
import Book from '../models/Book'
import LoginView from './LoginView'
import { getCurrentUser, logout as doLogout } from '../controllers/authController'

function AppView() {
  const [count, setCount] = useState(0)
  const [books, setBooks] = useState([])
  const [booksSource, setBooksSource] = useState(null)
  const [newTitle, setNewTitle] = useState('')
  const [newAuthor, setNewAuthor] = useState('')
  const [user, setUser] = useState(getCurrentUser())

  useEffect(() => {
    let mounted = true
    if (!user) return () => (mounted = false)
    getBooks()
      .then((res) => {
        if (!mounted) return
        const list = (res && res.books) || []
        setBooks(list.map((b) => Book.fromJson(b)))
        setBooksSource(res?.source || 'unknown')
      })
      .catch(() => {
        // silent fail; backend may not be available during local dev
      })
    return () => (mounted = false)
  }, [user])

  async function handleAdd(e) {
    e.preventDefault()
    const book = new Book({ title: newTitle, author: newAuthor })
    try {
      const created = await createBook(book)
      setBooks((s) => [...s, Book.fromJson(created)])
      setNewTitle('')
      setNewAuthor('')
    } catch (err) {
      console.error(err)
      // could show UI error
    }
  }

  async function handleDelete(id) {
    try {
      await deleteBook(id)
      setBooks((s) => s.filter((b) => b.id !== id))
    } catch (err) {
      console.error(err)
    }
  }

  function handleLogout() {
    doLogout()
    setUser(null)
    setBooks([])
  }

  if (!user) {
    return null
  }

  return null
}

export default AppView
