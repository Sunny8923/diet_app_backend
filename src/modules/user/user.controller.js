const userService = require("./user.service");

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const updatedUser = await userService.updateProfile(userId, req.body);

    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update profile" });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await userService.getProfile(userId);

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};
