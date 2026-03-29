import express from "express";
import cors from "cors";

const app = express();
// Middleware to parse JSON
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials : true }));

app.post('/login', (request, response) => {
    response.cookie("sessionId", "abac23432a", {
        httpOnly : false,
        secure: false

    });
    response.send({
        status: 200,
        message: 'logged-in successfully'
    });
})

app.get('/check', (req, res) => {
    console.log(req.headers.cookie);  // e.g., "sessionId=abc123xyz"
  res.json({ cookie: req.headers.cookie || "No cookie sent" });
  if(req.headers.cookie) {
    res.send({
        status: 200,
        message: 'Get Session-id successfully at server end'
    });
  }
})

app.listen(4000, () => console.log("✅ Server running on http://localhost:4000"));