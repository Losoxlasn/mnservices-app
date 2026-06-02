import fs from "fs";
const FILE = "./db/clients.json";
if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, "[]");

export function getClients() {
  return JSON.parse(fs.readFileSync(FILE));
}

export function updateClient(ref, data) {
  const clients = getClients();
  const i = clients.findIndex(c => c.ref === ref);
  if (i !== -1) {
    clients[i] = { ...clients[i], ...data };
    fs.writeFileSync(FILE, JSON.stringify(clients, null, 2));
  }
}
