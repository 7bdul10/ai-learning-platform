import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

export default function TopicQuiz() {
  const { topic_id } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  // LOAD QUESTIONS
  useEffect(() => {
    API.get(`/quiz/topic/${topic_id}`)
      .then((res) => setQuestions(res.data))
      .catch(() => alert("Failed to load quiz"))
      .finally(() => setLoading(false));
  }, [topic_id]);

  // ANSWER HANDLER
  const handleAnswer = (qid, opt) => {
    setAnswers((prev) => ({
      ...prev,
      [qid]: opt,
    }));
  };

  // SUBMIT QUIZ
  const submit = async () => {
    let score = 0;

    questions.forEach((q) => {
      if (answers[q.question_id] === q.correct_option) {
        score++;
      }
    });

    const user_id = localStorage.getItem("user_id");

    try {
      const res = await API.post("/quiz/topic/submit", {
        user_id: Number(user_id),
        topic_id: Number(topic_id),
        score,
      });

      // SAVE RESULT
      localStorage.setItem("topic_result", JSON.stringify(res.data));

      // ✅ FIXED NAVIGATION (NO INITIAL QUIZ LOOP)
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">

      <h1 className="text-xl font-bold mb-4">Topic Quiz</h1>

      {loading && <p>Loading...</p>}

      {!loading && questions.map((q) => (
        <div key={q.question_id} className="border p-4 mb-3">

          <p className="font-semibold">{q.question_text}</p>

          {["A", "B", "C", "D"].map((opt) => (
            <label key={opt} className="block">
              <input
                type="radio"
                name={q.question_id}
                onChange={() => handleAnswer(q.question_id, opt)}
              />
              {q[`option_${opt.toLowerCase()}`]}
            </label>
          ))}

        </div>
      ))}

      {!loading && (
        <button
          onClick={submit}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Submit Quiz
        </button>
      )}

    </div>
  );
}