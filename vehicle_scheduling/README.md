# Vehicle Maintenance Scheduler

Simple Node.js microservice for the Affordmed vehicle scheduling task.

## Run

1. Install dependencies
```bash
npm install
```

2. Create `.env` in project root with:
```env
LOG_ACCESS_TOKEN=your_token_here
LOG_API_URL=http://4.224.186.213/evaluation-service/logs
EVAL_BASE_URL=http://4.224.186.213/evaluation-service
PORT=4000
```

3. Start server
```bash
node server.js
```

Base URL: `http://localhost:4000`

## Endpoints

- `GET /health`
- `GET /depots`
- `GET /vehicles`
- `GET /schedule`

## Scheduling Method Used

This project uses **0/1 Knapsack** per depot.

For each depot:
1. `MechanicHours` is used as budget (max allowed hours).
2. Each vehicle task:
   - `Duration` = weight (hours used)
   - `Impact` = value (score gained)
3. We select a subset of tasks such that:
   - total duration is within budget
   - total impact is maximum

`/schedule` response includes:
- `depotId`
- `budgetHours`
- `usedHours`
- `totalImpact`
- `totalVehicles`
- `selectedTasks`

## Logging Middleware

Every API request and error is logged using the provided Log API via:
- [logger.js](/D:/Projects/23CDR098/logging_middleware/logger.js)


