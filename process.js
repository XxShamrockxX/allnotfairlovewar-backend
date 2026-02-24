export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { input } = req.body;

  // Worker Agent
  let result = `Processed: ${input}`;

  // Validator Agent
  const isValid = !result.includes("error");

  if (!isValid) {
    result = `Corrected: ${result}`;
  }

  res.status(200).json({ output: result });
}
