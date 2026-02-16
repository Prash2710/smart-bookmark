'use client'

import { supabase } from '@/lib/supabaseClient'

export default function Home() {

  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/dashboard`
      }
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      {/* Card */}
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        {/* Logo / Title */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">Smart Bookmark</h1>
          <p className="text-gray-500 text-sm mt-2">
            Save and manage your bookmarks securely
          </p>
        </div>

        {/* Login Button */}
        <button
          onClick={loginWithGoogle}
          className="w-full flex items-center justify-center gap-3 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Info text */}
        <p className="text-xs text-gray-400 text-center mt-6">
          Your bookmarks are private and synced in real-time.
        </p>
      </div>

    </div>
  )
}
