const prisma = require("../../config/prisma");

exports.generateDiet = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      diseases: true,
    },
  });

  if (!user || user.diseases.length === 0) {
    throw new Error("No diseases found for user");
  }

  const diseaseIds = user.diseases.map((d) => d.id);

  const rules = await prisma.rule.findMany({
    where: {
      diseaseId: { in: diseaseIds },
    },
    include: {
      food: true,
    },
  });

  const avoidSet = new Set();
  const recommendedFoods = [];

  for (const rule of rules) {
    if (rule.type === "avoid") {
      avoidSet.add(rule.food.name);
    } else if (rule.type === "recommended") {
      recommendedFoods.push(rule.food);
    }
  }

  // ❗ remove conflicts
  const filteredFoods = recommendedFoods.filter(
    (food) => !avoidSet.has(food.name),
  );

  const avoid = Array.from(avoidSet);

  // 🧠 categorize foods
  const byCategory = {
    protein: [],
    carb: [],
    healthy: [],
    mineral: [],
  };

  for (const food of filteredFoods) {
    if (byCategory[food.category]) {
      byCategory[food.category].push(food.name);
    }
  }

  // 🧠 smart meal plan
  const mealPlan = {
    breakfast: [
      ...byCategory.healthy.slice(0, 1),
      ...byCategory.carb.slice(0, 1),
    ],
    lunch: [
      ...byCategory.protein.slice(0, 1),
      ...byCategory.carb.slice(0, 1),
      ...byCategory.healthy.slice(1, 2),
    ],
    dinner: [
      ...byCategory.protein.slice(1, 2),
      ...byCategory.healthy.slice(0, 1),
    ],
  };

  return {
    avoid,
    mealPlan,
  };
};
