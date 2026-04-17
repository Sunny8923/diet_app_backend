const authService = require("./auth.service");

exports.createUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await authService.createUser(email, password);

    res.json(user);
  } catch (error) {
    console.error(error);

    res.status(400).json({
      message: error.message || "Something went wrong",
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await authService.loginUser(email, password);

    res.json({
      message: "Login successful",
      token: result.token,
      user: {
        id: result.user.id,
        email: result.user.email,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(400).json({
      message: error.message || "Something went wrong",
    });
  }
};

exports.getProfile = async (req, res) => {
  try {
    res.json({
      message: "Profile fetched",
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching profile" });
  }
};
