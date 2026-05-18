export function createMaintenanceSchedule(vehicles, mechanicHours) {
  if (!Array.isArray(vehicles)) {
    return { selectedTasks: [], usedHours: 0, totalImpact: 0 };
  }

  const budget = Math.max(0, Math.floor(Number(mechanicHours || 0)));
  const n = vehicles.length;

  if (budget === 0 || n === 0) {
    return { selectedTasks: [], usedHours: 0, totalImpact: 0 };
  }

  const dp = Array.from({ length: n + 1 }, () => Array(budget + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const duration = Math.max(0, Math.floor(Number(vehicles[i - 1].Duration || 0)));
    const impact = Math.max(0, Number(vehicles[i - 1].Impact || 0));

    for (let h = 0; h <= budget; h++) {
      dp[i][h] = dp[i - 1][h];
      if (duration <= h) {
        const withCurrent = dp[i - 1][h - duration] + impact;
        if (withCurrent > dp[i][h]) dp[i][h] = withCurrent;
      }
    }
  }

  const selectedTasks = [];
  let h = budget;

  for (let i = n; i > 0; i--) {
    if (dp[i][h] !== dp[i - 1][h]) {
      selectedTasks.push(vehicles[i - 1]);
      const duration = Math.max(0, Math.floor(Number(vehicles[i - 1].Duration || 0)));
      h -= duration;
      if (h < 0) h = 0;
    }
  }

  selectedTasks.reverse();

  const usedHours = selectedTasks.reduce(
    (sum, task) => sum + Math.max(0, Math.floor(Number(task.Duration || 0))),
    0
  );
  const totalImpact = selectedTasks.reduce(
    (sum, task) => sum + Math.max(0, Number(task.Impact || 0)),
    0
  );

  return { selectedTasks, usedHours, totalImpact };
}
