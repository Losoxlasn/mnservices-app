import fs from "fs";

const file = "./data/clients.json";

export function confirmPayment(phone) {
  const clients = JSON.parse(fs.readFileSync(file));

  const client = clients.find(
    c => c.phone === phone && c.status === "pending"
  );

  if (!client) return false;

  client.status = "paid";
  client.paidAt = new Date().toISOString();

  fs.writeFileSync(file, JSON.stringify(clients, null, 2));
  return true;
}
