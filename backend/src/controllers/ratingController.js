const prisma = require("../config/prisma");

exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5"
      });
    }

    const existingRating =
      await prisma.rating.findUnique({
        where: {
          userId_storeId: {
            userId: req.user.id,
            storeId
          }
        }
      });

    if (existingRating) {
      return res.status(400).json({
        message: "You already rated this store"
      });
    }

    const newRating =
      await prisma.rating.create({
        data: {
          rating,
          userId: req.user.id,
          storeId
        }
      });

    res.status(201).json({
      message: "Rating submitted successfully",
      newRating
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

exports.updateRating = async (req, res) => {
  try {

    const { storeId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5"
      });
    }

    const existingRating =
      await prisma.rating.findUnique({
        where: {
          userId_storeId: {
            userId: req.user.id,
            storeId
          }
        }
      });

    if (!existingRating) {
      return res.status(404).json({
        message: "Rating not found"
      });
    }

    const updatedRating =
      await prisma.rating.update({
        where: {
          userId_storeId: {
            userId: req.user.id,
            storeId
          }
        },
        data: {
          rating
        }
      });

    res.json({
      message: "Rating updated successfully",
      updatedRating
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};