const express = require("express");
const crypto = require("crypto");

const router = express.Router();

let activeQr = {
  officeId: "VORLDX-HQ-01",
  token: "",
  expiresAt: 0,
};

const rotateQrToken = () => {
  const randomCode = crypto.randomBytes(4).toString("hex").toUpperCase();
  activeQr = {
    officeId: "VORLDX-HQ-01",
    token: `VX-QR-${randomCode}`,
    expiresAt: Date.now() + 30000,
  };
};

rotateQrToken();

router.get("/current", (req, res) => {
  const now = Date.now();
  if (now >= activeQr.expiresAt) {
    rotateQrToken();
  }

  const expiresIn = Math.max(1, Math.ceil((activeQr.expiresAt - now) / 1000));

  res.json({
    officeId: activeQr.officeId,
    token: activeQr.token,
    expiresIn,
  });
});

router.post("/validate", (req, res) => {
  const { token } = req.body;
  const now = Date.now();

  if (now >= activeQr.expiresAt) {
    rotateQrToken();
    return res.status(400).json({ valid: false, message: "QR code expired. Please scan the refreshed QR." });
  }

  if (!token || token !== activeQr.token) {
    return res.status(400).json({ valid: false, message: "Invalid QR code." });
  }

  res.json({ valid: true, officeId: activeQr.officeId });
});

module.exports = router;