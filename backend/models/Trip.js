const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
{
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    destination:{
        type:String,
        required:true
    },

    days:{
        type:Number,
        required:true
    },

    budgetType:{
        type:String,
        required:true
    },

    interests:[String],

    itinerary:Object,

    estimatedBudget:Object,

    hotels:[Object]
},
{
    timestamps:true
});

module.exports = mongoose.model("Trip",tripSchema);