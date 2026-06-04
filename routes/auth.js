import express from "express";

const router = express.Router();

// Auth routes will be implemented in a follow-up task
router.get("/", (_req, res) => {
  res.json({ message: "Lumio auth routes" });
});

export default router;
