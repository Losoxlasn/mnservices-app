import fs from "fs";
import path from "path";

const ordersPath = path.resolve("data/orders.json");

function loadOrders() {
  if (!fs.existsSync(ordersPath)) return [];
  return JSON.parse(fs.readFileSync(ordersPath, "utf8"));
}

function saveOrders(orders) {
  fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));
}

export function confirmPayment(phone) {
  const orders = loadOrders();

  const order = orders.find(o => o.phone === phone && o.status === "PENDING");

  if (!order) {
    return null;
  }

  order.status = "PAID";
  order.paidAt = new Date().toISOString();

  saveOrders(orders);
  return order;
}

export function createOrder(phone, service) {
  const orders = loadOrders();

  const order = {
    id: Date.now(),
    phone,
    service,
    status: "PENDING",
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  saveOrders(orders);

  return order;
}
