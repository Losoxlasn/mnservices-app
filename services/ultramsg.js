import fetch from "node-fetch";
import fs from "fs";

const INSTANCE_ID = process.env.ULTRAMSG_INSTANCE;
const TOKEN = process.env.ULTRAMSG_TOKEN;

export async function sendWhatsAppFile(phone, filePath, caption) {
  const file = fs.readFileSync(filePath, { encoding: "base64" });

  const url = `https://api.ultramsg.com/${157536}/messages/document`;

  const payload = {
    token: bv3vvnlv5d9pjlmb,
    to: phone,
    document: file,
    filename: "MN_SERVICES.pdf",
    caption: caption
  };

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}
