export function deliverService(order) {
  return `
✅ PAIEMENT CONFIRMÉ

Merci pour votre paiement.

📦 Service : ${order.service}
🧾 Référence : ${order.id}

Votre commande est en cours de livraison.
— MN SERVICES
`;
}
