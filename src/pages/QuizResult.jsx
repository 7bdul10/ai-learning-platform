import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function QuizResult() {
  const [result, setResult] = useState(null);
  const [tab, setTab] = useState("overview");
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("quiz_result");
    if (data) setResult(JSON.parse(data));
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-xl font-bold">No Result Found</h2>
          <button
            onClick={() => navigate("/quiz")}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Take Quiz
          </button>
        </div>
      </div>
    );
  }

  const progress = (result.score / 5) * 100;

  const getInsight = () => {
    if (result.score <= 2) return "Weak fundamentals — revise basics";
    if (result.score <= 4) return "Good progress — keep improving";
    return "Excellent — ready for advanced level 🚀";
  };

  const tabs = ["overview", "ai", "strength", "weak", "next"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-6 relative overflow-hidden">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute w-72 h-72 bg-blue-300 blur-3xl opacity-20 rounded-full top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-300 blur-3xl opacity-20 rounded-full bottom-10 right-10"></div>

      {/* TITLE */}
      <h1 className="text-2xl font-bold text-center mb-6">
        📊 AI Quiz Dashboard
      </h1>

      {/* MAIN GRID */}
      <div className="grid grid-cols-12 gap-4">

        {/* LEFT PANEL */}
        <div className="col-span-3 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow h-fit sticky top-4">

          <h2 className="font-bold mb-3">🧠 AI Summary</h2>

          <p className="text-sm text-gray-700 mb-4">
            {getInsight()}
          </p>

          <div className="text-sm space-y-2">
            <p>📌 Score: <b>{result.score}/5</b></p>
            <p>🏅 Badge: <b>{result.badge}</b></p>
            <p>⚡ XP: <b>{result.xp_gained}</b></p>
            <p>📈 Level: <b>{result.level}</b></p>
          </div>

        </div>

        {/* CENTER PANEL */}
        <div className="col-span-6">

          {/* TABS */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-3 py-1 rounded-full text-sm transition ${
                  tab === t
                    ? "bg-blue-600 text-white"
                    : "bg-white/80 hover:bg-white"
                }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>

          {/* CONTENT CARD */}
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow min-h-[320px]">

            {tab === "overview" && (
              <div className="text-center">
                <p className="text-lg font-semibold">
                  Score: {result.score} / 5
                </p>

                <div className="w-full bg-gray-200 h-3 rounded mt-4">
                  <div
                    className="bg-blue-600 h-3 rounded transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="mt-2 text-gray-600">
                  Progress: {progress}%
                </p>
              </div>
            )}

            {tab === "ai" && (
              <div>
                <h2 className="font-bold mb-2">🧠 AI Insight</h2>
                <p>{getInsight()}</p>
              </div>
            )}

            {tab === "strength" && (
              <div className="bg-green-100 p-4 rounded">
                <h2 className="font-bold text-green-700">🟢 Strengths</h2>
                <p>Logical thinking & understanding concepts</p>
              </div>
            )}

            {tab === "weak" && (
              <div className="bg-red-100 p-4 rounded">
                <h2 className="font-bold text-red-700">🔴 Weak Areas</h2>
                <p>Some topics need revision</p>
              </div>
            )}

            {tab === "next" && (
              <ul className="list-disc ml-5 text-gray-700 space-y-1">
                <li>Revise weak topics</li>
                <li>Practice daily quizzes</li>
                <li>Use AI chatbot for doubts</li>
                <li>Take advanced test next</li>
              </ul>
            )}

          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="col-span-3 space-y-4">

          <div className="bg-white/80 p-4 rounded-xl shadow">
            <h3 className="font-bold">📊 Stats</h3>
            <p>Progress: {progress}%</p>
            <p>Level: {result.level}</p>
          </div>

          <div className="bg-white/80 p-4 rounded-xl shadow">
            <h3 className="font-bold">🎯 Tip</h3>
            <p className="text-sm">
              Consistency is the key to mastery 🚀
            </p>
          </div>

          <div className="bg-white/80 p-4 rounded-xl shadow">
            <h3 className="font-bold">🔥 Motivation</h3>
            <p className="text-sm">
              Small progress every day = big success.
            </p>
          </div>

        </div>

      </div>

      {/* FLOATING ACTION BAR */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow flex gap-4">

        <button
          onClick={() => navigate("/quiz")}
          className="text-blue-600 font-bold"
        >
          🔁 Retry
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="text-green-600 font-bold"
        >
          📚 Dashboard
        </button>

      </div>

    </div>
  );
}