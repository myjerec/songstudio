const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-opus-4-5",
        max_tokens: 1000,
        system: "Tu es un ghost-writer expert en paroles de chansons. Tu maîtrises tous les genres musicaux francophones et anglophones. Tu écris des paroles authentiques, percutantes, avec de bonnes rimes et un bon flow. Tu réponds UNIQUEMENT avec les paroles, sans explication ni commentaire.",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    const text = data.content?.map(b => b.text || "").join("") || "";
    res.json({ result: text });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

app.listen(PORT, () => console.log(`Song Studio running on port ${PORT}`));
