import fs from "fs";
import path from "path";

const filePath = path.resolve("data/leads.json");

export function getDashboard() {
  if (!fs.existsSync(filePath)) {
    return { total: 0, hot: [], warm: [], cold: [] };
  }

  const leads = JSON.parse(fs.readFileSync(filePath, "utf8"));

  return {
    total: leads.length,
    hot: leads.filter(l => l.level === "HOT"),
    warm: leads.filter(l => l.level === "WARM"),
    cold: leads.filter(l => l.level === "COLD")
  };
}
