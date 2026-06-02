import fs from "fs";

const FILE = "./data/sessions.json";

// auto-réparation du fichier JSON
function loadSessions() {
  try {
    if (!fs.existsSync(FILE)) {
      fs.writeFileSync(FILE, "{}");
    }
    const content = fs.readFileSync(FILE, "utf-8");
    return content ? JSON.parse(content) : {};
  } catch (e) {
    console.error("⚠️ sessions.json corrompu → réparation");
    fs.writeFileSync(FILE, "{}");
    return {};
  }
}

function saveSessions(sessions) {
  fs.writeFileSync(FILE, JSON.stringify(sessions, null, 2));
}

export function getSession(user) {
  const sessions = loadSessions();
  return sessions[user] || { step: "welcome" };
}

export function updateSession(user, newData) {
  const sessions = loadSessions();
  sessions[user] = { ...sessions[user], ...newData };
  saveSessions(sessions);
}
