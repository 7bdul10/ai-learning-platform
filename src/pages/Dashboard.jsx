import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import ChatBot from "../components/ChatBot";
import { motion } from "framer-motion";

export default function Dashboard() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("quiz_result");
    if (data) {
      setResult(JSON.parse(data));
    }
  }, []);

  if (!result) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto p-6">
          <h1 className="text-2xl font-bold">📊 AI Dashboard</h1>

          <p className="mt-4 text-gray-500">
            No quiz data found. Please take a quiz first.
          </p>

          <button
            onClick={() => navigate("/quiz")}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Go to Quiz
          </button>
        </div>

        <ChatBot />
      </Layout>
    );
  }

  const {
    score = 0,
    level = "Beginner",
    total_xp = 0,
    badge = "No Badge",
    progress = 0,
  } = result;

  const getColor = {
    Beginner: "text-red-500",
    Intermediate: "text-yellow-500",
    Advanced: "text-green-600",
  };

  const cards = [
    { title: "Score", value: `${score}/5` },
    { title: "Level", value: level },
    { title: "XP", value: total_xp },
    { title: "Badge", value: badge },
  ];

  return (
    <Layout>
      <div className="relative min-h-screen bg-gray-100 p-6 overflow-hidden">

        {/* 🌈 BACKGROUND GLOW */}
        <div className="absolute w-[500px] h-[500px] bg-blue-300 opacity-20 blur-3xl rounded-full top-10 left-20"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-300 opacity-20 blur-3xl rounded-full bottom-10 right-20"></div>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-6"
        >
          📊 AI Dashboard
        </motion.h1>

        {/* CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 bg-white rounded-xl shadow-lg hover:shadow-2xl transition"
            >
              <p className="text-gray-500">{card.title}</p>
              <b className="text-xl">{card.value}</b>
            </motion.div>
          ))}

        </div>

        {/* LEVEL DISPLAY */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-5 bg-white rounded-xl shadow"
        >
          <p className="text-gray-600">Current Level</p>
          <h2 className={`text-2xl font-bold ${getColor[level]}`}>
            {level}
          </h2>
        </motion.div>

        {/* PROGRESS BAR */}
        <div className="mt-6 p-4 bg-white rounded-xl shadow">

          <div className="bg-gray-200 h-4 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="bg-blue-600 h-full rounded-full"
            />
          </div>

          <p className="text-sm text-gray-500 mt-2">
            Progress: {progress}%
          </p>

        </div>

        {/* INSIGHTS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-5 bg-white rounded-xl shadow"
        >
          <p className="text-gray-700 text-lg">
            {score <= 2 && "⚠️ Need improvement in basics"}
            {score > 2 && score <= 4 && "👍 Good progress"}
            {score > 4 && "🔥 Excellent performance"}
          </p>
        </motion.div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 flex flex-wrap gap-3">

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/quiz")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Retry Quiz
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/marks")}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Enter Marks
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/analytics")}
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            View Analytics
          </motion.button>

        </div>

        {/* 🤖 GLOBAL CHATBOT */}
        <ChatBot />

      </div>
    </Layout>
  );
}