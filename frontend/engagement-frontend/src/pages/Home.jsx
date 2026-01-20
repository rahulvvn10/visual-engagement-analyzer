import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page home-page">
      <div className="home-bg" />

      <div className="home-container animate-in">

        {/* HERO */}
        <section className="home-hero">
          <h1 className="home-title">
            Engagement<br />Analytics
          </h1>

          <p className="home-subtitle">
            Intelligent analysis of user attention and emotional response.
          </p>

          <button className="start-btn" onClick={() => navigate("/action")}>
            Start Analysis
          </button>
        </section>

        {/* METRICS */}
        <section className="home-metrics">
          <div className="metric">
            <span>Session-based</span>
            <p>Engagement Analysis</p>
          </div>
          <div className="metric">
            <span>Emotion-aware</span>
            <p>Behavior Understanding</p>
          </div>
          <div className="metric">
            <span>Insight-driven</span>
            <p>Decision Support</p>
          </div>
        </section>

        {/* FEATURES */}
        <section className="home-features">
          <div className="feature">
            <h3>Engagement Detection</h3>
            <p>
              Identifies how actively users interact with content during a
              session using behavioral signals.
            </p>
          </div>

          <div className="feature">
            <h3>Emotion Analysis</h3>
            <p>
              Analyzes emotional cues to understand user reactions and overall
              sentiment.
            </p>
          </div>

          <div className="feature">
            <h3>Session Insights</h3>
            <p>
              Summarized engagement metrics and dominant behavioral states
              presented clearly.
            </p>
          </div>

          <div className="feature">
            <h3>Visual Dashboard</h3>
            <p>
              Clean charts and statistics designed for fast interpretation and
              review.
            </p>
          </div>

          <div className="feature">
            <h3>Realtime</h3>
            <p>
              Captures real time emotions which could help optimize your content
            </p>
          </div>

          <div className="feature">
            <h3>Privacy-Focused Design</h3>
            <p>
              Analysis is session-based with no persistent user profiling.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
