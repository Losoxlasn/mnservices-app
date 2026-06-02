import fs from "fs";

const file = "./data/clients.json";

export function getUnpaidClients() {
  const clients = JSON.parse(fs.readFileSync(file));
  const now = Date.now();

  return clients.filter(c => {
    if (c.status !== "pending") return false;
    const diff = now - new Date(c.date).getTime();
    return diff > 24 * 60 * 60 * 1000;
  });
}
