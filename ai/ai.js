import { services } from "../services/services.js";

export function diagnosticIA(message) {
  const msg = message.toLowerCase();

  if (msg.includes("pack premium") || msg.includes("whatsapp premium")) {
  return services.find(s => s.id === "pack_whatsapp_premium");
}

  if (msg.includes("cv")) {
    return services.find(s => s.id === "cv_pro");
  }

  if (msg.includes("lettre")) {
    return services.find(s => s.id === "lettre_motivation");
  }

  if (msg.includes("bot") || msg.includes("whatsapp")) {
    return services.find(s => s.id === "bot_whatsapp");
  }

  if (msg.includes("abonnement")) {
    return services.find(s => s.id === "abonnement_pro");
  }

  return {
    message: "Service non identifié. Un conseiller vous contactera."
  };
}
