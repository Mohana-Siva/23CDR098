import express from "express";
import { callEvalApi } from "../services/evalClient.js";
import { Log } from "../../logging_middleware/logger.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    await Log("backend", "info", "route", "vehicles api called");

    const data = await callEvalApi("/vehicles");

    await Log("backend", "info", "service", "vehicles data fetched");

    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
});

export default router;
