const express = require("express");
const router = express.Router();

router.get("/connect", (req, res) => {
   res.status(200).json({
      status: "ready",
      uptime: process.uptime(),
      timestamp: Date.now(),
   });
});

module.exports = router;
