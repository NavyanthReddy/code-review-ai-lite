import express from "express";
import cors from "cors";
const app = express();
app.use(express.json());


app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

app.get("/health", (req, res) => {
    res.json({ ok: true });
});

app.post("/v1/jobs", (req, res) => {
    const jobId = Math.random().toString(36).slice(2);
    res.json({
      jobId,
      status: "queued",
    });
  });
  

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
});