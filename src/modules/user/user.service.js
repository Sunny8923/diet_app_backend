const prisma = require("../../config/prisma");

exports.updateProfile = async (userId, data) => {
  const { diseases, ...rest } = data;

  return await prisma.user.update({
    where: { id: userId },
    data: {
      ...rest,

      // 👇 connect diseases
      ...(diseases && {
        diseases: {
          set: diseases.map((id) => ({ id })), // replace existing
        },
      }),
    },
    include: {
      diseases: true, // return diseases also
    },
  });
};

exports.getProfile = async (userId) => {
  return await prisma.user.findUnique({
    where: { id: userId },
    include: {
      diseases: true,
    },
  });
};
