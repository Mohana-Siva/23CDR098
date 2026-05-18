import express from "express";
import "dotenv/config";
import { Log } from "../logging_middleware/logger.js";
import departmentRoutes from "./routes/department.js";
import vehicleRoutes from "./routes/vehicle.js";
import scheduleRoutes from "./routes/schedule.js";

const app = express();

app.use(express.json());

app.use(async (req, res, next) => {
  try {
    await Log("backend", "info", "middleware", `${req.method} ${req.originalUrl}`);
    console.log("Request logged successfully");
  } catch (error) {
    console.log("Log failed:", error.message);
  }
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "Service is running" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.use("/depots", departmentRoutes);
app.use("/vehicles", vehicleRoutes);
app.use("/schedule", scheduleRoutes);

app.use(async (err, req, res, next) => {
  try {
    await Log("backend", "error", "handler", err.message);
  } catch (error) {
    console.log("Error log failed:", error.message);
  }

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`App running on ${port}`);
});
