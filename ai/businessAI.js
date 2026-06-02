export function businessAI(message = "") {
  const text = message.toLowerCase();

  if (text.includes("prix")) {
    return "Nos packs sont à partir de 15 000 FCFA avec livraison immédiate.";
  }

  if (text.includes("service")) {
    return `MN SERVICES propose :
- automatisation WhatsApp
- business digital
- documents professionnels
- accompagnement IA`;
  }

  if (text.includes("contact")) {
    return "📞 Support MN SERVICES : +221 70 342 54 54";
  }

  if (text.includes("aide") || text.includes("help")) {
    return "Tapez MENU pour commencer ou PAYÉ après paiement.";
  }

  return null;
}
