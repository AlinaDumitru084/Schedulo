import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert(error.message);
        return;
      }

      console.log("LOGIN SUCCESS:", data);

      alert("Logged in successfully 🚀");

      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert("Login error");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-[420px] p-10 rounded-3xl bg-white/5 border border-white/10 shadow-2xl">

        <h1 className="text-5xl font-bold text-center mb-3 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Welcome Back
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Log into your Schedulo account
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 rounded-2xl bg-white/10 text-white outline-none mb-4 border border-white/10"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-4 rounded-2xl bg-white/10 text-white outline-none mb-6 border border-white/10"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full p-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-lg hover:scale-[1.02] transition-all"
        >
          Log In
        </button>

      </div>
    </div>
  );
}