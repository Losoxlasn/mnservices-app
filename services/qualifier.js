export function qualify(text) {
  const msg = text.toLowerCase();

  if (
    msg.includes("prix") ||
    msg.includes("tarif") ||
    msg.includes("payer") ||
    msg.includes("wave") ||
    msg.includes("commande")
  ) {
    return "HOT";
  }

  if (
    msg.includes("info") ||
    msg.includes("details") ||
    msg.includes("comment") ||
    msg.includes("service")
  ) {
    return "WARM";
  }

  return "COLD";
}
