import { Link } from 'react-router-dom'

export default function WelcomeScreen() {

  return (

    <div className="relative min-h-screen overflow-hidden bg-black text-white flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-[150px] opacity-30"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        <h1 className="text-8xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 text-transparent bg-clip-text">
          Schedulo
        </h1>

        <p className="text-gray-300 text-2xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Your AI productivity assistant that helps you organize tasks,
          optimize focus and plan your day intelligently.
        </p>

        <div className="flex justify-center gap-5">

          <Link
            to="/signup"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-10 py-5 rounded-2xl text-xl font-bold hover:scale-105 transition duration-300 shadow-2xl shadow-purple-500/30"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border border-white/20 backdrop-blur-md bg-white/5 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/10 transition duration-300"
          >
            Log In
          </Link>

        </div>

      </div>

    </div>

  )
}