import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function MarksInput() {
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [marks, setMarks] = useState("");

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // =========================
  // 📚 LOAD SUBJECTS
  // =========================
  useEffect(() => {
    API.get("/data/subjects")
      .then((res) => setSubjects(res.data))
      .catch((err) => console.error(err));
  }, []);

  // =========================
  // 📖 LOAD TOPICS
  // =========================
  useEffect(() => {
    if (!subject) return;

    API.get(`/data/topics/${subject}`)
      .then((res) => setTopics(res.data))
      .catch((err) => console.error(err));
  }, [subject]);

  // =========================
  // 🚀 SUBMIT MARKS
  // =========================
  const submit = async () => {
    const user_id = localStorage.getItem("user_id");

    if (!subject || !topic || marks === "") {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/performance/add", {
        user_id: Number(user_id),
        subject_id: Number(subject),
        topic_id: Number(topic),
        marks: Number(marks),
      });

      const selectedTopic = topics.find(
        (t) => t.topic_id === Number(topic)
      );

      localStorage.setItem(
        "analysis",
        JSON.stringify({
          marks: Number(marks),
          subject_id: Number(subject),
          topic_id: Number(topic),
          topic_name: selectedTopic?.topic_name || "Unknown Topic",
          analysis: res.data.analysis,
        })
      );

      navigate("/analysis");
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // 🧠 UI
  // =========================
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between p-6 bg-gray-100">

      {/* =========================
          MAIN GRID
      ========================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">

        {/* 📌 LEFT PANEL */}
        <div className="lg:col-span-3 bg-white p-5 rounded-xl shadow">

          <h3 className="font-bold text-lg mb-3">📌 Guide</h3>

          <ul className="text-sm text-gray-600 space-y-2">
            <li>✔ Select subject first</li>
            <li>✔ Choose correct topic</li>
            <li>✔ Enter accurate marks</li>
            <li>✔ AI will analyze performance</li>
          </ul>

          <div className="mt-5 bg-blue-50 p-3 rounded-lg text-sm text-blue-700">
            💡 Honest input improves AI accuracy
          </div>

        </div>

        {/* 🧾 CENTER FORM */}
        <div className="lg:col-span-6 bg-white p-6 rounded-xl shadow">

          <h1 className="text-xl font-bold mb-4">
            Enter Marks
          </h1>

          {/* SUBJECT */}
          <select
            className="border p-2 w-full mb-3 rounded"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option value="">Select Subject</option>
            {subjects.map((s) => (
              <option key={s.subject_id} value={s.subject_id}>
                {s.subject_name}
              </option>
            ))}
          </select>

          {/* TOPIC */}
          <select
            className="border p-2 w-full mb-3 rounded"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={!subject}
          >
            <option value="">Select Topic</option>
            {topics.map((t) => (
              <option key={t.topic_id} value={t.topic_id}>
                {t.topic_name}
              </option>
            ))}
          </select>

          {/* MARKS */}
          <input
            type="number"
            placeholder="Enter Marks"
            className="border p-2 w-full mb-4 rounded"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />

          {/* SUBMIT */}
          <button
            onClick={submit}
            disabled={loading}
            className={`w-full px-4 py-2 rounded text-white transition ${
              loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

          {/* PROGRESS BAR */}
          {marks !== "" && (
            <div className="mt-6">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all"
                  style={{ width: `${Math.min(marks, 100)}%` }}
                />
              </div>

              <p className="text-sm text-gray-500 mt-2">
                Progress: {marks}%
              </p>
            </div>
          )}

        </div>

        {/* 🧠 RIGHT PANEL */}
        <div className="lg:col-span-3 bg-white p-5 rounded-xl shadow">

          <h3 className="font-bold text-lg mb-3">🧠 AI Insight</h3>

          {!marks && (
            <p className="text-sm text-gray-500">
              Enter marks to get AI feedback
            </p>
          )}

          {marks < 50 && marks !== "" && (
            <p className="text-red-500 text-sm">
              ⚠ Weak performance. Focus on basics.
            </p>
          )}

          {marks >= 50 && marks < 80 && (
            <p className="text-yellow-600 text-sm">
              👍 Good progress. Keep improving.
            </p>
          )}

          {marks >= 80 && (
            <p className="text-green-600 text-sm">
              🔥 Excellent performance!
            </p>
          )}

          <div className="mt-4 bg-purple-50 p-3 rounded-lg text-sm text-purple-700">
            📊 AI tracks your learning progress over time
          </div>

        </div>

      </div>

      {/* =========================
          🔻 BOTTOM STATUS BAR (FIX)
      ========================= */}
      <div className="mt-6 bg-white shadow rounded-xl p-4 flex items-center justify-between">

        <div className="text-sm text-gray-600">
          📊 System tracking performance & generating AI insights
        </div>

        <div className="flex gap-3 text-sm">

          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
            Active
          </span>

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            AI Online
          </span>

        </div>

      </div>

    </div>
  );
}