import { useEffect, useState } from "react";
import API from "../api/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const user_id = localStorage.getItem("user_id");

    API.get(`/analytics/user/${user_id}`)
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!data) {
    return <p className="p-6">Loading analytics...</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">

      <h1 className="text-2xl font-bold mb-4">
        📊 Performance Analytics
      </h1>

      {/* STATS */}
      <div className="grid grid-cols-2 gap-4 mb-6">

        <div className="p-4 border rounded">
          <p>Total Attempts</p>
          <h2 className="text-2xl font-bold">
            {data.total_attempts}
          </h2>
        </div>

        <div className="p-4 border rounded">
          <p>Average Score</p>
          <h2 className="text-2xl font-bold">
            {data.average_score.toFixed(2)}
          </h2>
        </div>

      </div>

      {/* CHART */}
      <div className="w-full h-80 bg-white p-4 border rounded">

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.chart}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="attempt" />
            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="score"
              stroke="#3b82f6"
              strokeWidth={3}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}