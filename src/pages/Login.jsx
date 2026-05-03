import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = async () => {
    try {
      setLoading(true);

      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("user_id", res.data.user_id);
      localStorage.setItem(
        "onboarding_completed",
        res.data.onboarding_completed
      );

      if (!res.data.onboarding_completed) {
        navigate("/quiz");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-100 to-purple-100">

      {/* LEFT SIDE (AI IMAGE + OVERLAY) */}
      <div className="hidden md:flex w-1/2 items-center justify-center relative overflow-hidden">

        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1677442135136-760c813028c0"
          alt="AI background"
          className="absolute w-full h-full object-cover"
        />

        {/* Light Overlay */}
        <div className="absolute w-full h-full bg-white/70 backdrop-blur-sm"></div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center px-10"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="logo"
            className="w-20 mx-auto mb-4"
          />

          <h1 className="text-5xl font-bold text-gray-800 mb-4">
           EduPilot AI
          </h1>

          <p className="text-gray-600">
            Your AI-powered learning companion 🚀
          </p>

          <div className="mt-8 text-sm text-gray-600 space-y-2">
            <p>📊 Track performance</p>
            <p>🤖 AI Tutor support</p>
            <p>🎯 Improve weak areas</p>
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50">

        {/* Background Shapes */}
        <div className="absolute w-72 h-72 bg-blue-300 opacity-20 rounded-full blur-3xl top-10 right-10"></div>
        <div className="absolute w-72 h-72 bg-purple-300 opacity-20 rounded-full blur-3xl bottom-10 left-10"></div>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-md p-8 rounded-2xl shadow-xl bg-white/80 backdrop-blur-md"
        >

          <h1 className="text-2xl font-bold mb-2 text-center text-gray-800">
            Welcome Back 👋
          </h1>

          <p className="text-sm text-gray-500 text-center mb-6">
            Continue your learning journey
          </p>

          {/* Email */}
          <input
            className="w-full border p-3 mb-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Button */}
          <button
            onClick={login}
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Signup */}
          <p className="text-sm text-gray-500 mt-4 text-center">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-blue-600 cursor-pointer"
            >
              Sign up
            </span>
          </p>

          {/* Footer */}
          <p className="text-xs text-gray-400 text-center mt-6">
            Powered by EduPilot AI 🚀
          </p>

        </motion.div>
      </div>
    </div>
  );
}