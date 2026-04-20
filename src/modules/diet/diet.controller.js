const dietService = require("./diet.service");

exports.getDiet = async (req, res) => {
  try {
    const userId = req.user.userId;

    const diet = await dietService.generateDiet(userId);

    res.json(diet);
  } catch (error) {
    console.error(error);

    res.status(400).json({
      message: error.message || "Failed to generate diet",
    });
  }
};
