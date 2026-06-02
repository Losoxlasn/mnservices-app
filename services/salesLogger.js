import fs from "fs";
import path from "path";

const file = path.resolve("data/sales.json");

export function logSale(phone, product, amount) {
  const sales = JSON.parse(fs.readFileSync(file, "utf8"));

  sales.push({
    phone,
    product,
    amount,
    date: new Date().toISOString()
  });

  fs.writeFileSync(file, JSON.stringify(sales, null, 2));
}
