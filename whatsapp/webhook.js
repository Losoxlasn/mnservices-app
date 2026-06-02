import express from "express";
import { handleMessage } from "../business/logic.js";

const router = express.Router();

router.post("/webhook", (req, res) => {
  const data = req.body;

  if (!data || !data.data) {
    return res.sendStatus(200);
  }

  const message = data.data.body;
  const from = data.data.from;

  const reply = handleMessage(from, message);

  res.json({
    reply: reply
  });
});

export default router;
