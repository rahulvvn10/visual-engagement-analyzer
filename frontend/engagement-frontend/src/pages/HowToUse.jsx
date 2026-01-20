import { useNavigate } from "react-router-dom";

export default function HowToUse() {
  const navigate = useNavigate();

  return (
    <div className="page how-visual-page">
      <div className="glass wide animate-in">

        {/* HEADER */}
        <div className="how-visual-header">
          <h1>Getting Started</h1>
          <p>Follow the steps below to complete an engagement analysis session.</p>
        </div>

        {/* STEP HIERARCHY */}
        <div className="step-timeline">

          {/* STEP 1 */}
          <div className="step-node">
            <div className="step-dot">1</div>
            <div className="step-content">
              <h3>Start Session</h3>
              <p>
                Open the analysis page and click <strong>Start Session</strong> to initiate the process.
              </p>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="step-node">
            <div className="step-dot">2</div>
            <div className="step-content">
              <h3>Video Playback</h3>
              <p>
                After approximately <strong>25 seconds</strong>, the video will
                appear and begin playing automatically.
              </p>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="step-node">
            <div className="step-dot">3</div>
            <div className="step-content">
              <h3>Webcam Analysis</h3>
              <p>
                While the video is playing, webcam-based engagement analysis
                runs in parallel in the background.
              </p>
            </div>
          </div>

          {/* STEP 4 */}
          <div className="step-node highlight">
            <div className="step-dot key">Q</div>
            <div className="step-content">
              <h3>Complete Session</h3>
              <p>
                Once the video finishes, ensure it is marked as
                <strong> completed</strong>, then press{" "}
                <span className="keycap">Q</span> on the webcam screen to end the
                session.
              </p>
            </div>
          </div>

          {/* STEP 5 */}
          <div className="step-node">
            <div className="step-dot">5</div>
            <div className="step-content">
              <h3>View Results</h3>
              <p>
                The system processes the captured data and displays the
                engagement analysis results on the dashboard.
              </p>
            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="how-visual-cta">
          <button className="start-btn" onClick={() => navigate("/action")}>
            Start a Session
          </button>
        </div>

      </div>
    </div>
  );
}
