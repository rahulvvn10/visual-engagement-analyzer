import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip
} from "recharts";

const COLORS = ["#22c55e", "#38bdf8", "#ef4444"];

export default function Analyze() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const completed = localStorage.getItem("sessionCompleted");
    if (!completed) {
      navigate("/action");
      return;
    }

    fetch("/insights.json", { cache: "no-store" })
      .then(res => res.json())
      .then(setData);
  }, []);

  const chartData = useMemo(() => {
    if (!data?.percentages) return [];
    return Object.entries(data.percentages).map(([name, value]) => ({
      name,
      value
    }));
  }, [data]);

  if (!data) {
    return (
      <div className="page center">
        <div className="glass">
          <p className="info">Analyzing session data…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="glass wide animate-in">

        <h2 className="title">Session Analysis</h2>

        <div className="stats">
          <div className="stat-card">
            <p className="label">Total Duration</p>
            <h3>{data.total_duration} sec</h3>
          </div>

          <div className="stat-card highlight">
            <p className="label">Dominant State</p>
            <h3>{data.dominant_state}</h3>
          </div>
        </div>

        <div className="charts">

          <div className="chart-card">
            <h3>Engagement Distribution</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                >
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3>Engagement Breakdown</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <Tooltip />
                <Bar dataKey="value" fill="#38bdf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        <div className="insights">
          <h3>Key Insights</h3>
          <ul>
            {data.insights.map((i, idx) => (
              <li key={idx} className="insight-item">
                {i}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
