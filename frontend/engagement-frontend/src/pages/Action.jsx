import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Action() {
  const videoRef = useRef(null);

  const [started, setStarted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const [showVideo, setShowVideo] = useState(false);
  const [countdown, setCountdown] = useState(25);

  const getEmbedUrl = (url) => {
    try {
      const parsed = new URL(url);

      let id = "";
      if (parsed.hostname.includes("youtube.com")) {
        id = parsed.searchParams.get("v");
      } else if (parsed.hostname.includes("youtu.be")) {
        id = parsed.pathname.slice(1);
      } else {
        return "";
      }

      return `https://www.youtube.com/embed/${id}?autoplay=1&controls=0&disablekb=1&fs=0&modestbranding=1&rel=0`;
    } catch {
      return "";
    }
  };

  const startSession = () => {
    const embed = getEmbedUrl(videoUrl);
    if (!embed) {
      alert("Please enter a valid YouTube link");
      return;
    }

    setEmbedUrl(embed);
    setStarted(true);
    localStorage.setItem("sessionCompleted", "true");

    fetch("http://localhost:5000/run-engagement").catch(() => {});

    setCountdown(25);
    setShowVideo(false);
  };

  useEffect(() => {
    if (!started || showVideo) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setShowVideo(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started, showVideo]);

  return (
    <div className="page center">
      <div className="glass wide">

        <h2>Content Session</h2>

        {!started && (
          <input
            type="text"
            placeholder="Paste YouTube video link"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="video-input"
          />
        )}

        {started && !showVideo && (
          <div className="countdown-overlay">
            <p>📷 Webcam analysis is running</p>
            <p>🎥 Video will start in</p>
            <h1>{countdown}</h1>
            <p>seconds</p>
          </div>
        )}

        {showVideo && (
          <iframe
            width="1400"
            height="700"
            src={embedUrl}
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen="true"
            style={{ borderRadius: "12px" }}
          />
        )}

        {!started && (
          <button className="play-btn" onClick={startSession}>
            ▶ Start Video and Analysis
          </button>
        )}

        {showVideo && !videoEnded && (
          <button onClick={() => setVideoEnded(true)}>
            Mark Video Completed
          </button>
        )}

        {videoEnded && (
          <Link to="/analyze">
            <button>Go to Analyzer</button>
          </Link>
        )}

      </div>
    </div>
  );
}
