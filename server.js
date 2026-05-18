import express from "express";
import "dotenv/config";
import { Log } from "./logging_middleware/logger.js";
import departmentRoutes from "./routes/department.js";
import vehicleRoutes from "./routes/vehicle.js";

const app = express();

app.use(express.json());

app.use(async (req, res, next) => {
  try {
    await Log("backend", "info", "middleware", `${req.method} ${req.originalUrl}`);
  } catch (err) {
    console.error("External logging failed:", err.message);
  }
  next();
});

app.get("/", async (req, res, next) => {
  try {
    await Log("backend", "debug", "route", "health route called");
    res.status(200).json({ ok: true, message: "Service is running" });
  } catch (err) {
    next(err);
  }
});

app.use("/departments", departmentRoutes);
app.use("/vehicles", vehicleRoutes);

app.get("/crash", (req, res, next) => {
  next(new Error("Forced crash for error logging test"));
});

app.use(async (err, req, res, next) => {
  try {
    await Log("backend", "error", "handler", err.message);
  } catch (logErr) {
    console.error("External error logging failed:", logErr.message);
  }
  res.status(500).json({ ok: false, message: "Internal Server Error" });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log("App running");
});
