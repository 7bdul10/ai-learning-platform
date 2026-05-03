import { useNavigate } from "react-router-dom";

export default function Analysis() {
  const navigate = useNavigate();
  const data = JSON.parse(localStorage.getItem("analysis"));

  if (!data) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold">No Analysis Found</h2>

        <button
          onClick={() => navigate("/marks")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Go Back to Marks Input
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col">

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">

        {/* LEFT PANEL */}
        <div className="lg:col-span-3 bg-white p-5 rounded-xl shadow">

          <h2 className="font-bold text-lg mb-3">📌 Summary</h2>

          <p className="text-sm text-gray-600 mb-2">
            Topic: <b>{data.topic_name || "N/A"}</b>
          </p>

          <p className="text-sm text-gray-600 mb-2">
            Marks: <b>{data.marks}</b>
          </p>

          <div className="mt-5 bg-blue-50 p-3 rounded-lg text-sm text-blue-700">
            💡 AI evaluates your performance automatically
          </div>

        </div>

        {/* CENTER PANEL */}
        <div className="lg:col-span-6 bg-white p-6 rounded-xl shadow">

          <h1 className="text-2xl font-bold mb-4">
            🧠 AI Analysis Dashboard
          </h1>

          {/* SCORE CARD */}
          <div className="bg-gray-100 p-4 rounded-lg mb-4">

            <h2 className="text-lg font-semibold">
              Performance Score
            </h2>

            <p className="text-3xl font-bold text-blue-600 mt-2">
              {data.marks}/100
            </p>

          </div>

          {/* AI ANALYSIS */}
          <div className="bg-green-50 p-4 rounded-lg mb-4">

            <h3 className="font-bold mb-2">AI Feedback</h3>

            <p className="text-gray-700">
              {data.analysis?.message || data.analysis || "No analysis available"}
            </p>

          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => navigate("/marks")}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              🔁 Retry
            </button>

            <button
              onClick={() => navigate("/learning", { state: data })}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              📚 Learning Material
            </button>

            <button
              onClick={() =>
                navigate(`/topic-quiz/${data.topic_id}`)
              }
              className="bg-purple-600 text-white px-4 py-2 rounded"
            >
              🧠 Take Quiz
            </button>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-3 bg-white p-5 rounded-xl shadow">

          <h2 className="font-bold text-lg mb-3">🧠 AI Insights</h2>

          {!data.marks && (
            <p className="text-sm text-gray-500">
              No data available
            </p>
          )}

          {data.marks < 50 && (
            <p className="text-red-500 text-sm">
              ⚠ Weak performance — revise fundamentals
            </p>
          )}

          {data.marks >= 50 && data.marks < 80 && (
            <p className="text-yellow-600 text-sm">
              👍 Good progress — keep practicing
            </p>
          )}

          {data.marks >= 80 && (
            <p className="text-green-600 text-sm">
              🔥 Excellent performance
            </p>
          )}

          <div className="mt-4 bg-purple-50 p-3 rounded-lg text-sm text-purple-700">
            📊 AI tracks your improvement over time
          </div>

        </div>

      </div>

      {/* ================= BOTTOM STATUS BAR ================= */}
      <div className="mt-6 bg-white shadow rounded-xl p-4 flex justify-between items-center">

        <div className="text-sm text-gray-600">
          📈 AI Learning System Active
        </div>

        <div className="flex gap-3 text-sm">

          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
            AI Online
          </span>

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            Analytics Running
          </span>

        </div>

      </div>

    </div>
  );
}