const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");

require("dotenv").config();

const prisma = new PrismaClient({
  adapter: new PrismaPg(
    new Pool({ connectionString: process.env.DATABASE_URL }),
  ),
});

async function main() {
  // 1️⃣ Foods
  const foods = [
    { name: "Sugar", category: "carb" },
    { name: "Rice", category: "carb" },
    { name: "Oats", category: "healthy" },
    { name: "Egg", category: "protein" },
    { name: "Fruits", category: "healthy" },
    { name: "Salt", category: "mineral" },
  ];

  for (const food of foods) {
    await prisma.food.upsert({
      where: { name: food.name },
      update: {},
      create: food,
    });
  }

  // 2️⃣ Get diseases
  const diabetes = await prisma.disease.findUnique({
    where: { name: "Diabetes" },
  });
  const bp = await prisma.disease.findUnique({
    where: { name: "Blood Pressure" },
  });
  const weightLoss = await prisma.disease.findUnique({
    where: { name: "Weight Loss" },
  });

  // 3️⃣ Get foods
  const sugar = await prisma.food.findUnique({ where: { name: "Sugar" } });
  const rice = await prisma.food.findUnique({ where: { name: "Rice" } });
  const oats = await prisma.food.findUnique({ where: { name: "Oats" } });
  const egg = await prisma.food.findUnique({ where: { name: "Egg" } });
  const fruits = await prisma.food.findUnique({ where: { name: "Fruits" } });
  const salt = await prisma.food.findUnique({ where: { name: "Salt" } });

  // 4️⃣ Rules
  const rules = [
    // Diabetes
    { diseaseId: diabetes.id, foodId: sugar.id, type: "avoid" },
    { diseaseId: diabetes.id, foodId: oats.id, type: "recommended" },

    // BP
    { diseaseId: bp.id, foodId: salt.id, type: "avoid" },
    { diseaseId: bp.id, foodId: fruits.id, type: "recommended" },

    // Weight Loss
    { diseaseId: weightLoss.id, foodId: rice.id, type: "avoid" },
    { diseaseId: weightLoss.id, foodId: egg.id, type: "recommended" },
  ];

  for (const rule of rules) {
    await prisma.rule.upsert({
      where: {
        diseaseId_foodId: {
          diseaseId: rule.diseaseId,
          foodId: rule.foodId,
        },
      },
      update: {},
      create: rule,
    });
  }

  console.log("Foods & Rules seeded ✅");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
