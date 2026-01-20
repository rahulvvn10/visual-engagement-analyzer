#  Visual Engagement Analyzer

A full end-to-end system for analyzing **user engagement while consuming video content**, using **computer vision, deep learning, and interactive analytics dashboards**.

This project focuses on **session-level behavioral analysis** rather than noisy frame-level predictions, ensuring meaningful and interpretable insights.

---

##  Problem Statement

Understanding user engagement during video consumption (movies, music videos, lectures, etc.) is crucial for content optimization.  
Traditional methods rely on explicit feedback, which is often unreliable or unavailable.

This project proposes an **implicit engagement analysis system** that:
- Observes facial cues via webcam
- Infers engagement states using a CNN
- Aggregates predictions temporally
- Presents insights in a modern analytics dashboard

---

##  Key Features

- 🎭 **Facial Emotion Recognition (CNN-based)**
- 🧠 **Engagement Mapping** (engaged / neutral / negative engagement)
- 🕒 **Temporal Window Aggregation** to reduce prediction noise
- 🎥 **User-provided Video Content** (YouTube embed support)
- ⏳ **Webcam Warm-up with Countdown Overlay**
- 📊 **Full-Screen Analytics Dashboard**
- 📈 **Engagement Timeline & Distribution Graphs**
- 🎯 **Confidence Indicators**
- 📄 **Export Analysis as PDF**
- 🧩 **Separation of Concerns** (Frontend / ML Pipeline)

---

## System Architecture

User
│
│ (YouTube Video)
▼
Frontend (React + Vite)
│
│ Start Analysis
▼
Notebook Execution (CNN + OpenCV)
│
│ Session Logs
▼
Temporal Aggregation
│
│ insights.json
▼
Analyze Dashboard (React)


---

##  Machine Learning Overview

### Model
- Convolutional Neural Network (CNN)
- Input: 48×48 grayscale facial images
- Output: Emotion classes

### Emotion → Engagement Mapping
```
engaged               → happy, surprise
neutral               → neutral
negative_engagement   → angry, disgust, fear, sad
```
### Why Temporal Aggregation?

Per-frame emotion predictions fluctuate heavily.
To address this, predictions are aggregated over time windows, producing stable and realistic engagement trends.

---


##  Frontend Overview
Action Page

User pastes a YouTube video link

Webcam analysis starts immediately

Video playback is delayed (30s) to allow webcam stabilization

Countdown overlay informs the user

Seeking/skipping is disabled

“Go to Analyzer” button appears only after video completion

Analyze Page

Anaylsis dashboard
Engagement distribution graphs
Insight summaries

---


##  Technologies Used

Frontend: React, Vite, CSS (Glassmorphism UI)

Backend: Node.js (lightweight orchestration)

ML / CV: TensorFlow, Keras, OpenCV

Data Handling: Python, NumPy

Visualization: Custom animated graphs (no heavy chart libraries)

---

##  How to Run the Project
1️⃣ Backend
cd backend
node server.js

2️⃣ Frontend
cd frontend/engagement-frontend
npm install
npm run dev

3️⃣ Notebook

The notebook is executed automatically when analysis starts.

---

##  Design Decisions & Justification

Notebook-based ML execution
Chosen due to webcam and OpenCV constraints in browsers.

User-triggered navigation
Avoids fragile synchronization between frontend and long-running ML tasks.

YouTube embed instead of <video>
Ensures compatibility with streamed content.

No backend inference serving
Keeps system lightweight and academically defensible.

---

##  Limitations
Webcam-based analysis runs locally

YouTube playback completion is user-confirmed

Not intended for real-time cloud deployment (future scope)

---

## Design Decisions & Justification

Notebook-based ML execution
Chosen due to webcam and OpenCV constraints in browsers.

User-triggered navigation
Avoids fragile synchronization between frontend and long-running ML tasks.

YouTube embed instead of <video>
Ensures compatibility with streamed content.

No backend inference serving
Keeps system lightweight and academically defensible.

---

## Future Enhancements

Emotion-level timeline

Multi-session comparison

Cloud-based inference

User authentication & storage

Real-time feedback overlays

---

## Conclusion

This project demonstrates how computer vision, deep learning, and frontend analytics can be combined to infer implicit user engagement in a robust and interpretable manner.
