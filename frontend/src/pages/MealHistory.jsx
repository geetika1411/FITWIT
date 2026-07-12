import { useEffect, useState } from "react";
import axios from "axios";

function MealHistory() {
  const [meals, setMeals] = useState([]);
const handleDelete = async (id) => {
  try {
    await axios.delete(
      `https://fitwit-k3of.onrender.com/api/auth/meal/${id}`
    );

    setMeals(
      meals.filter(
        (meal) => meal._id !== id
      )
    );

  } catch (error) {
    console.log(error);
  }
};


  useEffect(() => {
    const email = localStorage.getItem("email");

    axios
      .post(
        "https://fitwit-k3of.onrender.com/api/auth/meals",
        { email }
      )
      .then((res) => {
        setMeals(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
return (
  <div className="history-container">
    <h1>Meal History</h1>

    <table className="meal-table">
      <thead>
        <tr>
          <th>Food</th>
          <th>Amount</th>
          <th>Protein</th>
           <th>Action</th>
        </tr>
      </thead>

      <tbody>
       {meals.map((meal) => (
  <tr key={meal._id}>
    <td>{meal.foodName}</td>
    
    <td>{meal.protein}</td>
<td>
  {meal.foodName === "Paneer" ||
   meal.foodName === "Chicken" ||
   meal.foodName === "Soy Chunks" ||
   meal.foodName === "Oats"
    ? `${meal.quantity} g`
    : meal.foodName === "Milk"
    ? `${meal.quantity} glass`
    : meal.foodName === "Dal"
    ? `${meal.quantity} bowl`
    : meal.foodName === "Whey Protein"
    ? `${meal.quantity} scoop`
    : `${meal.quantity}`}
</td>
    <td>
      <button
        onClick={() =>
          handleDelete(meal._id)
        }
      >
        Delete
      </button>
    </td>
  </tr>
))}
      </tbody>
    </table>
  </div>
);
}
 
export default MealHistory;