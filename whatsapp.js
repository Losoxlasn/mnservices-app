import { diagnosticIA } from "../ai/ai.js";

export function handleWhatsAppMessage(message) {
  const service = diagnosticIA(message);

  if (service.nom) {
    return `✅ Service recommandé : ${service.nom}\n💰 Prix : ${service.prix} $\n📄 ${service.description}`;
  }

  return "❌ Nous n’avons pas compris votre demande. Un conseiller vous contactera.";
}
