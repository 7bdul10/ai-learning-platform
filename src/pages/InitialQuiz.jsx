import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function InitialQuiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  // LOAD QUIZ
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await API.get("/quiz/initial");
        setQuestions(res.data || []);
      } catch (err) {
        console.error(err);
        alert("Failed to load quiz");
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, []);

  const q = questions[current];

  const handleAnswer = (opt) => {
    setAnswers((prev) => ({
      ...prev,
      [q.question_id]: opt,
    }));
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prevQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const submit = async () => {
    try {
      setSubmitting(true);

      const user_id = localStorage.getItem("user_id");

      let score = 0;

      questions.forEach((q) => {
        if (answers[q.question_id] === q.correct_option) {
          score++;
        }
      });

      const res = await API.post("/quiz/submit-initial", {
        user_id: Number(user_id),
        score,
      });

      localStorage.setItem(
        "quiz_result",
        JSON.stringify({
          score,
          level: res.data?.level,
          xp_gained: res.data?.xp_gained,
          total_xp: res.data?.total_xp,
          badge: res.data?.badge,
        })
      );

      navigate("/result");

    } catch (err) {
      console.error(err);
      alert("Submit failed");
    } finally {
      setSubmitting(false);
    }
  };

  const progress = ((current + 1) / questions.length) * 100;

  const allAnswered =
    questions.length > 0 &&
    questions.every((q) => answers[q.question_id]);

  // ========================= UI =========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute w-80 h-80 bg-blue-300 opacity-20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-80 h-80 bg-purple-300 opacity-20 rounded-full blur-3xl bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl p-8 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl"
      >

        {/* HEADER */}
        <h1 className="text-2xl font-bold text-center mb-2">
          AI Assessment 🧠
        </h1>

        <p className="text-sm text-gray-500 text-center mb-4">
          Question {current + 1} of {questions.length}
        </p>

        {/* PROGRESS BAR */}
        <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* LOADING */}
        {loading && <p className="text-center">Loading...</p>}

        {/* QUESTION */}
        {!loading && q && (
          <AnimatePresence mode="wait">
            <motion.div
              key={q.question_id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >

              <h2 className="text-lg font-semibold mb-4">
                {q.question_text}
              </h2>

              <div className="space-y-3">
                {[
                  { key: "A", value: q.option_a },
                  { key: "B", value: q.option_b },
                  { key: "C", value: q.option_c },
                  { key: "D", value: q.option_d },
                ].map((opt) => (
                  <div
                    key={opt.key}
                    onClick={() => handleAnswer(opt.key)}
                    className={`p-3 border rounded-lg cursor-pointer transition ${
                      answers[q.question_id] === opt.key
                        ? "bg-blue-100 border-blue-500"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {opt.value}
                  </div>
                ))}
              </div>

            </motion.div>
          </AnimatePresence>
        )}

        {/* BUTTONS */}
        {!loading && (
          <div className="flex justify-between mt-6">

            <button
              onClick={prevQuestion}
              disabled={current === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Back
            </button>

            {current < questions.length - 1 ? (
              <button
                onClick={nextQuestion}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={submitting || !allAnswered}
                className={`px-4 py-2 rounded text-white ${
                  submitting || !allAnswered
                    ? "bg-gray-400"
                    : "bg-green-600"
                }`}
              >
                {submitting ? "Submitting..." : "Finish Quiz"}
              </button>
            )}

          </div>
        )}

      </motion.div>
    </div>
  );
}