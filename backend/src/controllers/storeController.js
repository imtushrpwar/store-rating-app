const prisma = require("../config/prisma");

exports.getStores = async (req, res) => {
  try {

    const stores = await prisma.store.findMany({
      include: {
        ratings: true
      }
    });

    const result = stores.map((store) => {

      const averageRating =
        store.ratings.length > 0
          ? store.ratings.reduce(
              (sum, r) => sum + r.rating,
              0
            ) / store.ratings.length
          : 0;

      const userRating = store.ratings.find(
        (rating) =>
          rating.userId === req.user.id
      );

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating,
        userRating: userRating
          ? userRating.rating
          : null
      };
    });

    res.json(result);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

exports.searchStores = async (req, res) => {
  try {

    const { name, address } = req.query;

    const stores = await prisma.store.findMany({
      where: {
        AND: [
          name
            ? {
                name: {
                  contains: name,
                  mode: "insensitive"
                }
              }
            : {},
          address
            ? {
                address: {
                  contains: address,
                  mode: "insensitive"
                }
              }
            : {}
        ]
      }
    });

    res.json(stores);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};