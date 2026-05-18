import express from "express";
import { callEvalApi } from "../services/evalClient.js";
import { createMaintenanceSchedule } from "../services/scheduler.js";
import { Log } from "../../logging_middleware/logger.js";

const router = express.Router();

function toArray(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.depots)) return data.depots;
  if (data && Array.isArray(data.vehicles)) return data.vehicles;
  if (data && Array.isArray(data.tasks)) return data.tasks;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
}

router.get("/", async (req, res, next) => {
  try {
    await Log("backend", "info", "route", "schedule api called");

    const depotsResponse = await callEvalApi("/depots");
    const depots = toArray(depotsResponse);
    const vehiclesResponse = await callEvalApi("/vehicles");
    const allVehicles = toArray(vehiclesResponse);

    const schedule = [];

    for (const depotItem of depots) {
      const depotId =
        depotItem.ID || depotItem.id || depotItem.depotId || depotItem.name || depotItem.code;
      if (!depotId) continue;
      const mechanicHours = Number(depotItem.MechanicHours || depotItem.mechanicHours || 0);

      const vehicles = allVehicles.filter((v) => {
        const vDepot = v.DepotID || v.depotId || v.depot || v.depotID;
        if (vDepot === undefined || vDepot === null) return true;
        return String(vDepot) === String(depotId);
      });
      const result = createMaintenanceSchedule(vehicles, mechanicHours);

      schedule.push({
        depotId,
        budgetHours: mechanicHours,
        usedHours: result.usedHours,
        totalImpact: result.totalImpact,
        totalVehicles: vehicles.length,
        selectedTasks: result.selectedTasks,
      });
    }

    schedule.sort((a, b) => String(a.depotId).localeCompare(String(b.depotId)));

    await Log("backend", "info", "service", "schedule created successfully");

    res.status(200).json({
      totalDepots: schedule.length,
      schedule,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
