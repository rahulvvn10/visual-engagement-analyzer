const express = require("express");
const { exec } = require("child_process");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

app.get("/run-engagement", (req, res) => {
  const sessionId = req.query.sessionId;

  const command =
    `python -m jupyter nbconvert --execute "D:/visual engagement analyzer/engagement_pipeline.ipynb" ` +
    `--to notebook --ExecutePreprocessor.timeout=-1`;

  exec(command, {
    env: {
      ...process.env,
      SESSION_ID: sessionId
    }
  });

  res.json({ status: "started", sessionId });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
