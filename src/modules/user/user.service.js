const prisma = require("../../config/prisma");

exports.updateProfile = async (userId, data) => {
  return await prisma.user.update({
    where: { id: userId },
    data,
  });
};

exports.getProfile = async (userId) => {
  return await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      age: true,
      weight: true,
      goal: true,
    },
  });
};
