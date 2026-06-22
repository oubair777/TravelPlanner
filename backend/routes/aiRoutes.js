const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const generateItinerary =
  require("../services/geminiService");

router.post("/generate", protect, async (req,res)=>{

  try{

    const {
      destination,
      days,
      budgetType,
      interests
    } = req.body;

    const response =
      await generateItinerary(
        destination,
        days,
        budgetType,
        interests
      );

    res.json({
      itinerary: response
    });

  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

});

module.exports = router;