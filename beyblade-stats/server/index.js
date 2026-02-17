const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzJ1pCF4Um3bPvoegoF9Utqw25zPhWm-TL5FaBFHRDznWmAVhWUS-b0-dxXZX3qIyX1/exec";

// Proxy GET combos
app.get("/api/combos", async (req, res) => {
  try {
    const token = req.query.token;
    const url = `${APPS_SCRIPT_URL}?action=combos&token=${encodeURIComponent(token)}`;
    const r = await fetch(url);
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "proxy_error" });
  }
});

// Proxy POST add_combo
app.post("/api/combos", async (req, res) => {
  try {
    const r = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    // Apps Script a veces responde como texto
    const text = await r.text();
    try {
      res.status(r.status).json(JSON.parse(text));
    } catch {
      res.status(r.status).send(text);
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "proxy_error" });
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Proxy running on http://localhost:${PORT}`));
