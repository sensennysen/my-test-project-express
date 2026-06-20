const router = require("express").Router();

router.get("/", (req, res) => {
  res.json({
    ok: true,
    uptime: Math.round(process.uptime()),
    now: new Date().toISOString()
  });
});

module.exports = router;
