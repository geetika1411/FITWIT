import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const [data, setData] = useState(null);
  const [foods, setFoods] = useState([]);
  const navigate = useNavigate();

 useEffect(() => {
  const email = localStorage.getItem("email");

  if (!email) {
    navigate("/");
    return;
  }

  axios
    .post("https://fitwit-k3of.onrender.com/api/auth/dashboard", {
      email,
    })
    .then((res) => {
      setData(res.data);
    })
    .catch((err) => {
      console.log(err);
    });

  axios
    .post("https://fitwit-k3of.onrender.com/api/auth/food", {
      email,
    })
    .then((res) => {
      setFoods(res.data.foods);
    })
    .catch((err) => {
      console.log(err);
    });

}, [navigate]);;

  if (!data) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="dashboard">
      <h1>Welcome, {data.name}</h1>
      <p className="subtitle">
      Locked In 🔒
      </p>

      <div className="cards">
        <div className="card">
         <h3>⚖️ BMI</h3>
          <p>{data.bmi}</p>
        </div>

        <div className="card">
         <h3>🎯 Goal</h3>
          <p>{data.goal}</p>
        </div>

        <div className="card">
          <h3>🥩 Protein Goal</h3>
          <h2>{data.proteinGoal.toFixed(1)} g</h2>
        </div>

        <div className="card">
       <h3>🔥 Calories</h3>
          <p>{data.calorieGoal}</p>
        </div>

        <div className="card">
          <h3>💪 Consumed</h3>
          <p>{Number(data.consumedProtein).toFixed(1)} g</p>
        </div>

        <div className="card">
          <h3>📉 Remaining</h3>
          <p>{data.remainingProtein.toFixed(1)} g</p>
        </div>

        <div className="card">
          <h3>⭐ Excess</h3>
          <p>{data.excessProtein} g</p>
        </div>
      </div>

      <div className="progress-section">
        <h3>Protein Progress</h3>

        <progress
          value={Math.min(
            data.consumedProtein,
            data.proteinGoal
          )}
          max={data.proteinGoal}
        />

        <p>
          {Math.min(
            (
              (data.consumedProtein /
                data.proteinGoal) *
              100
            ).toFixed(0),
            100
          )}
          % Complete
        </p>

        <p>
          {Math.min(
            data.consumedProtein,
            data.proteinGoal
          ).toFixed(1)}
          {" / "}
          {data.proteinGoal} g
        </p>
      </div>
      <div className="recommendations">
  <h2>🍽 Recommended Foods</h2>

  <div className="food-list">
    {foods.map((food, index) => (
      <div
        key={index}
        className="food-card"
      >
        {food}
      </div>
    ))}
  </div>
</div>

      <div className="top-buttons">
        <button onClick={() => navigate("/addmeal")}>
          Add Meal
        </button>

        <button onClick={() => navigate("/history")}>
          Meal History
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("email");
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;