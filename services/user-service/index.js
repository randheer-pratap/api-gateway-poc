const express = require("express");

const app = express();

const PORT = process.env.PORT || 3001;

app.get("/users", (req, res) => {
  res.json({
    service: "User Service",

    userContext: {
      userId: req.headers["x-user-id"],
      role: req.headers["x-user-role"],
    },

    runningOn: PORT,
  });
});

app.listen(PORT, () => {
  console.log(`User Service running on ${PORT}`);
});
