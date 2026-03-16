const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();
app.use(bodyParser.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/strict", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: `Responda APENAS o resultado numérico, sem texto ou explicações:

${userMessage}`,
    });

    res.json({
      reply: response.output_text.trim(),
    });

  } catch (error) {
    console.error("ERRO STRICT COMPLETO:", error.response?.data || error);
    res.status(500).json({ error: "Erro interno no servidor" });
  }
});

app.listen(3000, () => {
  console.log("Servidor Strict rodando em http://localhost:3000");
});