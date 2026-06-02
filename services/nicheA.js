export function getServiceResponse(message, phone) {
  if (message.includes("1")) {
    return `📄 CV et lettre pro
💰 15 $
✅ Livraison PDF / Word
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("2")) {
    return `🚀 Pack Job Booster
💰 25 $
✔ CV + Lettre + Script WhatsApp
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("3")) {
    return `🤖 Coaching IA Express
💰 30 $
✔ Accès IA WhatsApp 7 jours
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("oui")) {
    return `💳 Veuillez effectuer le paiement Wave à ce numéro :
📞 77 208 04 16
Après paiement, envoyez "PAYÉ".`;
  }

  return `❌ Option non reconnue, tapez MENU pour revenir au menu principal.`;
}
