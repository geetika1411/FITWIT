const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getProfile,
  getProteinGoal,
  getFoodRecommendation,
  getCalorieGoal,
  addMeal,
  getMeals,
  getProteinProgress,
  getBMI,
  getDashboard,
  deleteMeal
} = require("../controllers/authcontroller");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/protein", getProteinGoal);
router.post("/food", getFoodRecommendation);
router.post("/calories", getCalorieGoal);
router.post("/meal", addMeal);
router.post("/meals", getMeals);
router.post("/progress", getProteinProgress);
router.post("/bmi", getBMI);
router.post("/dashboard", getDashboard);
router.delete("/meal/:mealId", deleteMeal);
module.exports = router;