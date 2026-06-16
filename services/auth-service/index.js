const express = require("express");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 3006;
const JWT_SECRET = process.env.JWT_SECRET;

app.get("/token/admin", (req, res) => {
  const token = jwt.sign(
    {
      userId: "1",
      username: "admin",
      role: "ADMIN",
    },
    JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );

  res.json({ token });
});

app.get("/token/user", (req, res) => {
  const token = jwt.sign(
    {
      userId: "2",
      username: "john",
      role: "USER",
    },
    JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );

  res.json({ token });
});

app.get("/validate", (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.sendStatus(401);
  }

  try {
    const token = authHeader.replace("Bearer ", "");

    const decoded = jwt.verify(token, JWT_SECRET);

    const role = decoded.role;

    const requestedPath = req.headers["x-original-uri"];

    const permissions = {
      ADMIN: ["/users", "/products", "/orders"],

      USER: ["/products"],
    };

    const allowedRoutes = permissions[role] || [];

    const allowed = allowedRoutes.some((route) =>
      requestedPath.startsWith(route),
    );

    if (!allowed) {
      return res.sendStatus(403);
    }

    res.setHeader("X-User-Id", decoded.userId);

    res.setHeader("X-User-Role", decoded.role);

    return res.sendStatus(200);
  } catch (error) {
    return res.sendStatus(401);
  }
});

app.listen(PORT, () => {
  console.log(`Auth Service running on ${PORT}`);
});
