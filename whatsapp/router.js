import express from "express";
import { handleWhatsAppMessage } from "./whatsapp.js";

export const whatsappRouter = express.Router();

whatsappRouter.post("/webhook", (req, res) => {
  const { message, phone } = req.body;

  const response = handleWhatsAppMessage(message, phone);
  res.json({ reply: response });
});

app.get("/admin/sales", (req, res) => {
  const sales = JSON.parse(
    fs.readFileSync(path.resolve("data/sales.json"), "utf8")
  );
  res.json(sales);
});
