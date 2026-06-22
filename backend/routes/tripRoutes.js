const express = require("express");
const router = express.Router();
const Trip = require("../models/Trip");
const protect = require("../middleware/authMiddleware");

const {
  createTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip
} = require("../controllers/tripController");

router.post("/", protect, createTrip);

router.get("/", protect, async (req, res) => {
  try {

    const trips = await Trip.find({
      userId: req.user.id
    });

    res.json(trips);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

router.get("/:id", protect, getTripById);

router.put("/:id", protect, updateTrip);

router.delete("/:id", protect, deleteTrip);

module.exports = router;