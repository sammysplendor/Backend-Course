import express from "express";

const router = express.Router();

router.get("/profile", (req, res) => {
  res.json({ message: "Profile page" });
});

export default router;
