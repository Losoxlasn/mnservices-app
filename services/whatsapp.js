import fetch from "node-fetch";

const INSTANCE_ID = process.env.ULTRAMSG_INSTANCE_ID;
const TOKEN = process.env.ULTRAMSG_TOKEN;

export async function sendMessage(to, message) {
  try {
    const url =
      `https://api.ultramsg.com/${157536}/messages/chat` +
      `?token=${bv3vvnlv5d9pjlmb}`;

    const payload = new URLSearchParams();
    payload.append("to", to);
    payload.append("body", message);

    const response = await fetch(url, {
      method: "POST",
      body: payload,
    });

    const data = await response.json();
    console.log("📤 Message envoyé :", data);
  } catch (err) {
    console.error("❌ Erreur envoi WhatsApp :", err.message);
  }
}
