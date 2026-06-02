import fs from "fs";
import path from "path";

const filePath = path.resolve("data/leads.json");

export function saveLead(phone, message, level = "WARM") {
  let leads = [];

  if (fs.existsSync(filePath)) {
    leads = JSON.parse(fs.readFileSync(filePath, "utf8"));
  }

  leads.push({
    phone,
    message,
    level,
    date: new Date().toISOString()
  });

  fs.writeFileSync(filePath, JSON.stringify(leads, null, 2));
}
