const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Meal = require("../models/Meal");
const registerUser = async (req, res) => {
  try {
   const {
  name,
  email,
  password,
  age,
  gender,
  height,
  weight,
  activityLevel,
  goal
} = req.body;

const hashedPassword = await bcrypt.hash(password, 10);

const user = await User.create({
  name,
  email,
  password: hashedPassword,
  age,
  gender,
  height,
  weight,
  activityLevel,
  goal
});

    res.status(201).json({
      success: true,
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
const deleteMeal = async (req, res) => {
  const { mealId } = req.params;

  await Meal.findByIdAndDelete(mealId);

  res.json({
    message: "Meal Deleted"
  });
};


const loginUser = async (req, res) => {
  console.log("LOGIN API HIT");
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );
  console.log("User Found:", user);
console.log("Password Match:", isMatch);

  if (!isMatch) {
    return res.status(400).json({
      message: "Invalid password"
    });
  }

  res.json({
    message: "Login Successful",
    email: user.email,
    name: user.name
  });
};
const getProfile = async (req, res) => {
  res.json({
    message: "Profile API Working"
  });
};
const getProteinGoal = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  const weight = user.weight;
  const goal = user.goal;
  let protein;

if (goal === "Muscle Gain") {
  protein = weight * 1.8;
}
else if(goal=== "Weight Loss"){
  protein = weight * 1.6;
}
else {
  protein = weight * 1.2;
}
  res.json({
  name: user.name,
  goal: user.goal,
  weight: user.weight,
  proteinGoal: `${protein}g/day`
});
};
const getFoodRecommendation = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  const goal = user.goal;

  let foods = [];
  if (goal === "Muscle Gain") {
  foods = [
    "🥚 Eggs",
    "🍗 Chicken",
    "🥤 Whey Protein",
    "🧀 Paneer",
    "🌱 Soy Chunks",
    "🥛 Greek Yogurt",
    "🥜 Peanut Butter",
    "🥣 Oats"
  ];
}

else if (goal === "Weight Loss") {
  foods = [
    "🥚 Egg Whites",
    "🥛 Greek Yogurt",
    "🥣 Oats",
    "🥗 Salad",
    "🌱 Sprouts",
    "🍲 Dal",
    "🫓 Besan Chilla"
  ];
}

else {
  foods = [
    "🥚 Eggs",
    "🥛 Milk",
    "🧀 Paneer",
    "🍲 Dal",
    "🥣 Oats",
    "🥛 Greek Yogurt"
  ];
}

  
  res.json({
    name: user.name,
    goal: user.goal,
    foods
  });
};
const getCalorieGoal = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  const weight = user.weight;
  const goal = user.goal;

  let calories;

  if (goal === "Muscle Gain") {
    calories = weight * 40;
  } else if (goal === "Weight Loss") {
    calories = weight * 30;
  } else {
    calories = weight * 35;
  }

  res.json({
    name: user.name,
    goal: user.goal,
    weight: user.weight,
    calorieGoal: `${calories} kcal/day`
  });
};
const addMeal = async (req, res) => {
  const { email, foodName, quantity } = req.body;

  const proteinData = {
    Eggs: 6,      // per egg
    Milk: 8,      // per glass
    Paneer: 18,   // per 100g
    Chicken: 31,  // per 100g
    Dal: 9,       // per bowl

  "Whey Protein": 24,   // per scoop
  "Besan Chilla": 8,    // per chilla
  "Soy Chunks": 52,     // per 100g
  "Greek Yogurt": 10,   // per cup
  "Peanut Butter": 8,   // per 2 tbsp
  Oats: 13             // per 100g

 
  };

  let protein;

 if (
  foodName === "Paneer" ||
  foodName === "Chicken" ||
  foodName === "Soy Chunks" ||
  foodName === "Oats"
) {
  protein =
    (quantity / 100) *
    proteinData[foodName];
} else {
  protein =
    proteinData[foodName] * quantity;
}
  const meal = await Meal.create({
    email,
    foodName,
    quantity,
    protein
  });

  res.json({
    message: "Meal Added",
    meal
  });
};
 
const getMeals = async (req, res) => {
  const { email } = req.body;

  const meals = await Meal.find({ email });

  res.json(meals);
};
const getProteinProgress = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  const meals = await Meal.find({ email });

  let consumedProtein = 0;

  meals.forEach((meal) => {
    consumedProtein += meal.protein;
  });

  let targetProtein;

  if (user.goal === "Muscle Gain") {
    targetProtein = user.weight * 1.8;
  } else if (user.goal === "Weight Loss") {
    targetProtein = user.weight * 1.6;
  } else {
    targetProtein = user.weight * 1.2;
  }

  res.json({
    targetProtein,
    consumedProtein,
    remainingProtein: targetProtein - consumedProtein
  });
};
const getBMI = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  const heightInMeters = user.height / 100;

  const bmi = (
    user.weight /
    (heightInMeters * heightInMeters)
  ).toFixed(1);

  let category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  res.json({
    name: user.name,
    bmi,
    category
  });
};
const getDashboard = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  const meals = await Meal.find({ email });

  let consumedProtein = 0;

  meals.forEach((meal) => {
    consumedProtein += meal.protein;
  });

  let proteinGoal;
  let calorieGoal;

  if (user.goal === "Muscle Gain") {
    proteinGoal = user.weight * 1.8;
    calorieGoal = user.weight * 40;
  } else if (user.goal === "Weight Loss") {
    proteinGoal = user.weight * 1.6;
    calorieGoal = user.weight * 30;
  } else {
    proteinGoal = user.weight * 1.2;
    calorieGoal = user.weight * 35;
  }

  const heightInMeters = user.height / 100;

  const bmi = (
    user.weight /
    (heightInMeters * heightInMeters)
  ).toFixed(1);
const remainingProtein =
  Math.max(
    proteinGoal - consumedProtein,
    0
  );

const excessProtein =
  Math.max(consumedProtein - proteinGoal, 0)
    .toFixed(1);
  res.json({
    name: user.name,
    goal: user.goal,
    weight: user.weight,
    proteinGoal,
    calorieGoal,
    bmi,
    consumedProtein,
    remainingProtein,
    excessProtein
     
  });
};
module.exports = {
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
};