// services/wave.js

export function getWavePaymentInstructions(service = "service MN SERVICES") {
  return `
💳 PAIEMENT VIA WAVE

Merci d’effectuer le paiement pour :
➡️ ${service}

📱 Numéro Wave : 77 208 04 16
👤 Nom : MN SERVICES

Après paiement, envoyez une capture d’écran pour validation.
Un agent prendra immédiatement votre commande.
`;
}
