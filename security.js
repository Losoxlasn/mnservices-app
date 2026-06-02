export function verifyRequest(req) {
  const allowed = ["POST"];
  if (!allowed.includes(req.method)) {
    return false;
  }
  if (!req.body || !req.body.from) {
    return false;
  }
  return true;
}
