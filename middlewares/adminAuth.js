export function adminAuth(req, res, next) {
  const password = req.query.key;
  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(403).send("Accès refusé");
  }
  next();
}
