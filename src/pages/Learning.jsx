import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate, useLocation } from "react-router-dom";

export default function Learning() {
  const [content, setContent] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const analysis = location.state;

  // ❌ SAFE CHECK
  if (!analysis) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold">No Analysis Found</h2>

        <button
          onClick={() => navigate("/marks")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  // LOAD CONTENT
  useEffect(() => {
    if (!analysis?.topic_id) return;

    API.get(`/content/${analysis.topic_id}`)
      .then((res) => setContent(res.data.items || []))
      .catch((err) => console.error(err));
  }, [analysis.topic_id]);

  // 🔥 SAFE IMAGE FALLBACKS (NO INTERNET ISSUES)
  const fallbackImages = [
    "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg",
    "https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg",
    "https://images.pexels.com/photos/2566573/pexels-photo-2566573.jpeg",
    "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
    "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
  ];

  const getImage = (title, index) => {
    return fallbackImages[index % fallbackImages.length];
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-2">
        📚 Learning Resources
      </h1>

      <p className="mb-6 text-gray-600">
        Topic: <b>{analysis.topic_name}</b>
      </p>

      {/* GRID */}
      {content.length === 0 ? (
        <p className="text-red-500">No content available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {content.map((c, i) => (
            <div
              key={c.content_id || i}
              className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden"
            >

              {/* TITLE */}
              <div className="p-4">
                <h3 className="font-bold text-lg">
                  {c.title}
                </h3>
              </div>

              {/* IMAGE (CLICKABLE) */}
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={c.image || getImage(c.title, i)}
                  alt={c.title}
                  className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition duration-300"
                  onError={(e) => {
                    e.target.src = getImage(c.title, i);
                  }}
                />
              </a>

              {/* FOOTER */}
              <div className="p-4 flex justify-between items-center">

                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 text-sm hover:underline"
                >
                  Open Resource →
                </a>

                <span className="text-xs text-gray-400">
                  📖 Study Material
                </span>

              </div>

            </div>
          ))}

        </div>
      )}

      {/* QUIZ BUTTON */}
      <button
        onClick={() => navigate(`/topic-quiz/${analysis.topic_id}`)}
        className="mt-8 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
      >
        🧠 Take Topic Quiz
      </button>

    </div>
  );
}