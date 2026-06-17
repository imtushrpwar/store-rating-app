const prisma = require("../config/prisma");

exports.getOwnerDashboard = async (req, res) => {
  try {

    const store = await prisma.store.findFirst({
      where: {
        ownerId: req.user.id
      },
      include: {
        ratings: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          }
        }
      }
    });

    if (!store) {
      return res.status(404).json({
        message: "Store not found"
      });
    }

    const averageRating =
      store.ratings.length > 0
        ? store.ratings.reduce(
            (sum, r) => sum + r.rating,
            0
          ) / store.ratings.length
        : 0;

    res.json({
      storeName: store.name,
      averageRating,
      ratedUsers: store.ratings
    });

  } catch(error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};