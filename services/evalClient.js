const BASE_URL = process.env.EVAL_BASE_URL || "http://20.244.56.213/evaluation-service";
const TOKEN = process.env.LOG_ACCESS_TOKEN;

export async function callEvalApi(path) {
  const response = await fetch(BASE_URL + path, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Eval API request failed");
  }

  return await response.json();
}
