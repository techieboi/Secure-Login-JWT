const jwt = require("jsonwebtoken");

// Middleware to protect routes: allows only requests with a valid token
function verifyToken(req, res, next) {
  const header = req.headers["authorization"];

  if (!header) {
    return res.status(401).json({ message: "No token provided" });
  }

  // The header looks like: Bearer <token>
  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = verifyToken;
