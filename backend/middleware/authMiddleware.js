const jwt = require("jsonwebtoken");

function requireAuth(roles = []) {
  return (req, res, next) => {
    try {
      const header = req.headers.authorization || "";
      const token = header.startsWith("Bearer ") ? header.slice(7) : null;
      if (!token) return res.status(401).json({ message: "Missing token" });

      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload; // { id, role }
      if (roles.length && !roles.includes(payload.role))
        return res.status(403).json({ message: "Forbidden: role not allowed" });

      next();
    } catch (e) {
      res.status(401).json({ message: "Invalid/Expired token" });
    }
  };
}

module.exports = { requireAuth };
