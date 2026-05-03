import { Routes, Route, Navigate } from "react-router-dom";

// =========================
// AUTH
// =========================
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// =========================
// CORE QUIZ FLOW
// =========================
import InitialQuiz from "./pages/InitialQuiz";
import QuizResult from "./pages/QuizResult";

// =========================
// MAIN APP
// =========================
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";

// =========================
// LEARNING SYSTEM
// =========================
import Learning from "./pages/Learning";
import TopicQuiz from "./pages/TopicQuiz";

// =========================
// PERFORMANCE FLOW
// =========================
import MarksInput from "./pages/MarksInput";
import Analysis from "./pages/Analysis";

// =========================
// ADMIN
// =========================
import AdminPanel from "./pages/AdminPanel";

// =========================
// PROTECTED ROUTE
// =========================
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user_id");

  return user ? children : <Navigate to="/" />;
};

// =========================
// APP ROUTES
// =========================
export default function App() {
  return (
    <Routes>

      {/* ================= AUTH ================= */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* ================= INITIAL QUIZ ================= */}
      <Route
        path="/quiz"
        element={
          <ProtectedRoute>
            <InitialQuiz />
          </ProtectedRoute>
        }
      />

      {/* ================= RESULT ================= */}
      <Route
        path="/result"
        element={
          <ProtectedRoute>
            <QuizResult />
          </ProtectedRoute>
        }
      />

      {/* ================= DASHBOARD ================= */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      {/* ================= LEARNING ================= */}
      <Route
        path="/learning"
        element={
          <ProtectedRoute>
            <Learning />
          </ProtectedRoute>
        }
      />

      {/* ================= PERFORMANCE ================= */}
      <Route
        path="/marks"
        element={
          <ProtectedRoute>
            <MarksInput />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analysis"
        element={
          <ProtectedRoute>
            <Analysis />
          </ProtectedRoute>
        }
      />

      {/* ================= TOPIC QUIZ ================= */}
      <Route
        path="/quiz/topic/:topic_id"
        element={
          <ProtectedRoute>
            <TopicQuiz />
          </ProtectedRoute>
        }
      />

      {/* ================= ADMIN ================= */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminPanel />
          </ProtectedRoute>
        }
      />

      {/* ================= DEFAULT REDIRECT ================= */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}