// ===============================
// LOGIQUE DE RÉPONSES WHATSAPP
// ===============================

export default function replies(message, session) {
  const text = String(message).toLowerCase().trim();

  // ----------------------------
  // MESSAGE DE BIENVENUE
  // ----------------------------
  if (session.step === "WELCOME") {
    return {
      message:
        "Bienvenue chez MN Services 👋\n\n" +
        "1️⃣ Nos services\n" +
        "2️⃣ Commander\n" +
        "3️⃣ Assistance",
      sessionUpdate: { step: "MENU" }
    };
  }

  // ----------------------------
  // MENU PRINCIPAL
  // ----------------------------
  if (session.step === "MENU") {
    if (text === "1") {
      return {
        message:
          "📦 Nos services :\n" +
          "- Bots WhatsApp\n" +
          "- Automatisation business\n" +
          "- Livraison digitale\n\n" +
          "Tapez 0 pour revenir au menu",
        sessionUpdate: { step: "SERVICES" }
      };
    }

    if (text === "2") {
      return {
        message:
          "🛒 Commande en cours.\n" +
          "Un agent va vous contacter sous peu.",
        sessionUpdate: { step: "ORDER" }
      };
    }

    if (text === "3") {
      return {
        message:
          "📞 Assistance client\n" +
          "Expliquez votre problème.",
        sessionUpdate: { step: "SUPPORT" }
      };
    }

    return {
      message: "❌ Choix invalide. Tapez 1, 2 ou 3.",
      sessionUpdate: {}
    };
  }

  // ----------------------------
  // RETOUR MENU
  // ----------------------------
  if (text === "0") {
    return {
      message:
        "Menu principal :\n" +
        "1️⃣ Nos services\n" +
        "2️⃣ Commander\n" +
        "3️⃣ Assistance",
      sessionUpdate: { step: "MENU" }
    };
  }

  // ----------------------------
  // PAR DÉFAUT
  // ----------------------------
  return {
    message:
      "Je n’ai pas compris votre message.\n" +
      "Tapez 0 pour revenir au menu.",
    sessionUpdate: {}
  };
}
