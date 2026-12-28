export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { name, dob, gender, question, lang } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY is missing in Vercel." });
  }

  const languageRule =
    lang === "ml"
      ? "Write the entire response strictly in Malayalam script (മലയാളം ലിപിയിൽ മാത്രം എഴുതുക). NEVER use Manglish or English letters when writing Malayalam. Use simple, natural, everyday spoken Malayalam that young people easily understand."
      : "Write the answer in trendy, engaging Gen-Z English.";

  const prompt = `
    You are a fun, accurate, modern Gen-Z astrologer and numerologist.
    User Details:
    - Name: ${name}
    - Date of Birth: ${dob}
    - Gender: ${gender}
    - Question: "${question}"

    Strict Rules:
    1. ${languageRule}
    2. Keep the response VERY SHORT and clear (maximum 3 short sentences). Do not write long paragraphs.
    3. Make it specific, intriguing, and directly answer the question.
    4. Never say "As an AI" or give boring disclaimers. Be confident and engaging.
  `;

  try {
    const host = ["generativelanguage", "googleapis", "com"].join(".");
    const path = "/v1beta/models/gemini-3.5-flash-lite:generateContent?key=";
    const fullUrl = "https://" + host + path + apiKey;

    const response = await fetch(fullUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ error: data.error?.message || "Gemini API Error" });
    }

    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
    return res.status(200).json({ answer });
  } catch (error) {
    return res.status(500).json({ error: "Server Error: " + error.message });
  }
}
