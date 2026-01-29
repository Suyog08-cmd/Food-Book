const express = require("express");
const User = require("../models/User");

const router = express.Router();

/* ======================
   LOGIN (NO JWT)
   ====================== */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    username: user.username,
    role: user.role,
  });
});

module.exports = router;
