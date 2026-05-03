import { useState } from "react";
import API from "../api/api";

export default function AdminPanel() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const [topicId, setTopicId] = useState("");
  const [contentTitle, setContentTitle] = useState("");
  const [url, setUrl] = useState("");

  // 🔹 Add Subject
  const addSubject = async () => {
    await API.post(`/admin/add-subject?name=${subject}`);
    alert("Subject added");
  };

  // 🔹 Add Topic
  const addTopic = async () => {
    await API.post(
      `/admin/add-topic?subject_id=${subjectId}&name=${topic}&difficulty=${difficulty}`
    );
    alert("Topic added");
  };

  // 🔹 Add Content
  const addContent = async () => {
    await API.post(
      `/admin/add-content?topic_id=${topicId}&title=${contentTitle}&url=${url}&type=video&difficulty=${difficulty}`
    );
    alert("Content added");
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Admin Panel</h1>

      {/* SUBJECT */}
      <div className="p-4 border rounded">
        <h2 className="font-bold">Add Subject</h2>
        <input
          className="border p-2 w-full"
          placeholder="Subject Name"
          onChange={(e) => setSubject(e.target.value)}
        />
        <button onClick={addSubject} className="bg-blue-500 text-white px-4 py-2 mt-2">
          Add Subject
        </button>
      </div>

      {/* TOPIC */}
      <div className="p-4 border rounded">
        <h2 className="font-bold">Add Topic</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Subject ID"
          onChange={(e) => setSubjectId(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="Topic Name"
          onChange={(e) => setTopic(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="Difficulty"
          onChange={(e) => setDifficulty(e.target.value)}
        />

        <button onClick={addTopic} className="bg-green-500 text-white px-4 py-2">
          Add Topic
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-4 border rounded">
        <h2 className="font-bold">Add Content</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Topic ID"
          onChange={(e) => setTopicId(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="Title"
          onChange={(e) => setContentTitle(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="URL"
          onChange={(e) => setUrl(e.target.value)}
        />

        <button onClick={addContent} className="bg-purple-500 text-white px-4 py-2">
          Add Content
        </button>
      </div>
    </div>
  );
}