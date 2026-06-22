const Trip = require("../models/Trip");

const createTrip = async(req,res)=>{

    try{

        const {
            destination,
            days,
            budgetType,
            interests
        } = req.body;



const trip = await Trip.create({
  userId:req.user.id,
  destination,
  days,
  budgetType,
  interests,
});

        res.status(201).json(trip);

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
const getTrips = async (req, res) => {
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
};
const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    if (trip.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    res.json(trip);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const updateTrip = async (req, res) => {
  try {

    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    if (trip.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    const updatedTrip = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTrip);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const deleteTrip = async (req, res) => {
  try {

    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    if (trip.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    await Trip.findByIdAndDelete(req.params.id);

    res.json({
      message: "Trip Deleted"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip
};