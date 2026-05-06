import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

import { supabase } from '../lib/supabase'

export default function SignUpScreen() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSignup() {

    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      alert(error.message)
      return
    }

    alert('Account created successfully!')
    navigate('/login')
  }

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">

      <div className="absolute w-[500px] h-[500px] bg-pink-600 opacity-20 blur-[150px] rounded-full"></div>

      <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">

        <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text text-center">
          Create Account
        </h1>

        <p className="text-gray-400 text-center mb-10">
          Start organizing your life smarter with AI.
        </p>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-pink-500 transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-pink-500 transition"
          />

        </div>

        <button
          onClick={handleSignup}
          className="w-full mt-7 bg-gradient-to-r from-pink-500 to-purple-600 py-4 rounded-2xl text-xl font-bold hover:scale-[1.02] transition duration-300 shadow-lg shadow-pink-500/30"
        >
          Create Account
        </button>

        <p className="text-gray-400 text-center mt-8">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-pink-400 hover:text-purple-400"
          >
            Log In
          </Link>

        </p>

      </div>

    </div>

  )
}