import express from "express";
import { callEvalApi } from "../services/evalClient.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const data = await callEvalApi("/departments");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
