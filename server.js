const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: "AI Backend Live Hai" });
});

app.post('/chat', async (req, res) => {
  try {
    const message = req.body.message;
    const response = await fetch('https://text.pollinations.ai/' + encodeURIComponent(message));
    const reply = await response.text();
    res.json({ reply: reply });
  } catch (e) {
    res.json({ reply: "Error, fir try karo" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server chal gaya"));
