export function getServiceResponse(message, phone) {
  if (message.includes("1")) {
    return `📄 Pack Réseaux Sociaux
💰 50 $
✅ 30 posts prêts à publier
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("2")) {
    return `🎬 Scripts vidéos TikTok / Reels
💰 40 $
✔ PDF + Storyboard
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("3")) {
    return `🤖 Coaching IA Créatif
💰 75 $
✔ Accès IA WhatsApp + Templates
Tapez OUI pour payer par Wave.`;
  }

  if (message.includes("oui")) {
    return `💳 Veuillez effectuer le paiement Wave à ce numéro :
📞 77 208 04 16
Après paiement, envoyez "PAYÉ".`;
  }

  return `❌ Option non reconnue, tapez MENU pour revenir au menu principal.`;
}
