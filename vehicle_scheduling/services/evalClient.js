const BASE_URL = process.env.EVAL_BASE_URL || "http://4.224.186.213/evaluation-service";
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
    let errorBody = "";
    try {
      errorBody = await response.text();
    } catch (e) {
      errorBody = "";
    }
    throw new Error(`Eval API failed: ${response.status} ${response.statusText} ${errorBody}`);
  }

  return await response.json();
}
