import fs from "fs";
import { SERVICES } from "./catalogue.js";
import { generatePDF } from "./pdfGenerator.js";
import { sendWhatsAppFile } from "./ultramsg.js";

const DATA_PATH = "./data/projects.json";

export async function handleMessage(user, message) {
  if (!fs.existsSync("data")) fs.mkdirSync("data");
  if (!fs.existsSync(DATA_PATH)) fs.writeFileSync(DATA_PATH, "{}");

  const data = JSON.parse(fs.readFileSync(DATA_PATH));

  if (!data[user]) {
    data[user] = {
      service: null,
      answers: [],
      paid: false,
      createdAt: new Date()
    };
  }

  // Choix du service
  if (!data[user].service && SERVICES[message]) {
    data[user].service = SERVICES[message];
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));

    return `Vous avez choisi :
${SERVICES[message].name}
Prix : ${SERVICES[message].price}

Veuillez payer via Wave :
${process.env.WAVE_PAY_LINK}

Répondez PAYÉ après paiement.`;
  }

  // Paiement
  if (message.toLowerCase() === "payé") {
    data[user].paid = true;

    const pdfPath = generatePDF(user, data[user]);

    await sendWhatsAppFile(
      user,
      pdfPath,
      `Service livré : ${data[user].service.name}`
    );

    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
    return "Paiement confirmé. Document envoyé.";
  }

  // Accueil
  if (!data[user].service) {
    return `Bienvenue chez MN SERVICES.

Choisissez un service :
1️⃣ Projet professionnel PDF – 10 000 FCFA
2️⃣ Business plan – 25 000 FCFA
3️⃣ Accompagnement post-formation – 50 000 FCFA

Répondez par 1, 2 ou 3.`;
  }

  // Collecte
  data[user].answers.push(message);
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));

  return "Information enregistrée.";
}
