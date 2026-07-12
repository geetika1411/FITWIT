import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddMeal() {
  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("");

  const navigate = useNavigate();

  const handleAddMeal = async (e) => {
    e.preventDefault();

    const email = localStorage.getItem("email");

    try {
      await axios.post(
        "https://fitwit-k3of.onrender.com/api/auth/meal",
        {
          email,
          foodName,
          quantity
        }
      );

      alert("Meal Added Successfully");
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Failed to add meal");
    }
  };

  return (
    <div>
      <h2>Add Meal</h2>

      <form onSubmit={handleAddMeal}>
       <select
  value={foodName}
  onChange={(e) =>
    setFoodName(e.target.value)
  }
>
  <option value="">Select Food</option>
  <option value="Eggs">Eggs</option>
  <option value="Milk">Milk</option>
  <option value="Paneer">Paneer</option>
  <option value="Chicken">Chicken</option>
  <option value="Dal">Dal</option>
   <option value="Whey Protein">Whey Protein</option>
  <option value="Besan Chilla">Besan Chilla</option>
  <option value="Soy Chunks">Soy Chunks</option>
  <option value="Greek Yogurt">Greek Yogurt</option>
  <option value="Peanut Butter">Peanut Butter</option>
  <option value="Oats">Oats</option>
</select>
<label>
  {foodName === "Paneer" || foodName === "Chicken"
    ? "Weight (grams)"
    : foodName === "Milk"
    ? "Number of Glasses"
    : foodName === "Dal"
    ? "Number of Bowls"
    : foodName === "Eggs"
    ? "Number of Eggs"
    : "Quantity"}
</label>
<input
  type="number"
  placeholder={
    foodName === "Eggs"
      ? "Number of Eggs"
      : foodName === "Milk"
      ? "Number of Glasses"
      : foodName === "Dal"
      ? "Number of Bowls"
      : foodName === "Whey Protein"
      ? "Number of Scoops"
      : foodName === "Besan Chilla"
      ? "Number of Chillas"
      : foodName === "Greek Yogurt"
      ? "Number of Cups"
      : foodName === "Peanut Butter"
      ? "Number of Servings"
      : foodName === "Paneer"
      ? "Paneer (grams)"
      : foodName === "Chicken"
      ? "Chicken (grams)"
      : foodName === "Soy Chunks"
      ? "Soy Chunks (grams)"
      : foodName === "Oats"
      ? "Oats (grams)"
      : "Quantity"
  }
  value={quantity}
  onChange={(e) =>
    setQuantity(e.target.value)
  }
/>
  

        <button type="submit">
          Add Meal
        </button>
      </form>
    </div>
  );
}

export default AddMeal;