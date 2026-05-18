import express from "express";
import { callEvalApi } from "../services/evalClient.js";

const router = express.Router();

router.get("/:department", async (req, res) => {
  try {
    const department = req.params.department;
    const data = await callEvalApi(`/vehicles/${department}`);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
