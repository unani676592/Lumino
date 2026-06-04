import express from "express";

const router = express.Router();

// User routes will be implemented in a follow-up task
router.get("/", (_req, res) => {
  res.json({ message: "Lumio user routes" });
});

export default router;
