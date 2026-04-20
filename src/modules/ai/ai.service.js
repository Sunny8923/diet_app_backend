const prisma = require("../../config/prisma");
const OpenAI = require("openai");
require("dotenv").config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.askQuestion = async (userId, question) => {
  // 1️⃣ Get user data
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      diseases: true,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  // 2️⃣ Get rules
  const diseaseIds = user.diseases.map((d) => d.id);

  const rules = await prisma.rule.findMany({
    where: {
      diseaseId: { in: diseaseIds },
    },
    include: {
      food: true,
      disease: true,
    },
  });

  // 3️⃣ Build context
  const diseaseNames = user.diseases.map((d) => d.name).join(", ");

  const rulesText = rules
    .map((r) => `${r.disease.name}: ${r.food.name} is ${r.type}`)
    .join("\n");

  // 4️⃣ Prompt (VERY IMPORTANT)
  const prompt = `
You are a professional diet assistant.

User Profile:
- Age: ${user.age || "unknown"}
- Weight: ${user.weight || "unknown"}
- Goal: ${user.goal || "unknown"}
- Diseases: ${diseaseNames || "none"}

Diet Rules:
${rulesText}

User Question:
${question}

Instructions:
- Give a clear, short, human-friendly answer
- Follow diet rules strictly
- Do NOT contradict rules
- If unsure, suggest caution
`;

  // 5️⃣ Call OpenAI
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a helpful diet assistant." },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
  });

  return response.choices[0].message.content;
};
