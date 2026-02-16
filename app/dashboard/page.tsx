'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [bookmarks, setBookmarks] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(true)

  // AUTH + OAUTH HANDLING
  useEffect(() => {
    const init = async () => {

      // 🔥 IMPORTANT: handle Google OAuth redirect on Vercel
      try {
        await supabase.auth.exchangeCodeForSession(window.location.href)
      } catch (err) {
        // ignore if not coming from OAuth redirect
      }

      // check session after exchange
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        window.location.replace('/')
        return
      }

      setUser(session.user)

      await fetchBookmarks()
      setLoading(false)

      // realtime subscription
      const channel = supabase
        .channel('bookmarks-realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'bookmarks' },
          () => fetchBookmarks()
        )
        .subscribe()

      return () => {
        supabase.removeChannel(channel)
      }
    }

    init()
  }, [])

  // FETCH BOOKMARKS
  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    setBookmarks(data || [])
  }

  // ADD BOOKMARK
  const addBookmark = async () => {
    if (!title || !url) return

    const { data } = await supabase.auth.getUser()
    const user = data.user

    if (!user) return

    await supabase.from('bookmarks').insert({
      title,
      url,
      user_id: user.id
    })

    setTitle('')
    setUrl('')
  }

  // DELETE BOOKMARK
  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id)
  }

  // LOGOUT
  const logout = async () => {
    await supabase.auth.signOut()
    window.location.replace('/')
  }

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-3xl mx-auto p-4 flex justify-between">
          <h1 className="font-bold text-lg">Smart Bookmark</h1>
          <button onClick={logout} className="text-red-500">
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto p-6">

        {/* Add bookmark */}
        <div className="bg-white p-4 rounded shadow mb-6">
          <h2 className="font-semibold mb-3">Add Bookmark</h2>

          <div className="flex gap-3">
            <input
              className="border px-3 py-2 w-full rounded"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="border px-3 py-2 w-full rounded"
              placeholder="URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button
              onClick={addBookmark}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>
        </div>

        {/* Bookmark list */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">My Bookmarks</h2>

          {bookmarks.length === 0 ? (
            <p>No bookmarks yet.</p>
          ) : (
            bookmarks.map((b) => (
              <div key={b.id} className="flex justify-between border p-3 mb-2 rounded">
                <div>
                  <p className="font-medium">{b.title}</p>
                  <a href={b.url} target="_blank" className="text-blue-600 text-sm">
                    {b.url}
                  </a>
                </div>

                <button
                  onClick={() => deleteBookmark(b.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}
