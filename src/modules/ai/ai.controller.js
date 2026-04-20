const aiService = require("./ai.service");

exports.ask = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { question } = req.body;

    const answer = await aiService.askQuestion(userId, question);

    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "AI error" });
  }
};
