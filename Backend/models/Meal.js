const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true
    },

    foodName: {
      type: String,
      required: true
    },
 quantity: {
      type: Number,
      required: true
    },
    protein: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Meal", mealSchema);