export function getServiceResponse(message, phone) {
  if (message.includes("1")) {
    return `📄 Business Plan Express
💰 50 $
✅ Livraison PDF
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("2")) {
    return `🚀 Pack Marketing IA
💰 40 $
✔ Contenus réseaux + Scripts WhatsApp
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("3")) {
    return `⚡ Accélérateur Business IA
💰 100 $
✔ Plan d’action + accès IA 30 jours
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("oui")) {
    return `💳 Veuillez effectuer le paiement Wave à ce numéro :
📞 77 208 04 16
Après paiement, envoyez "PAYÉ".`;
  }

  return `❌ Option non reconnue, tapez MENU pour revenir au menu principal.`;
}
