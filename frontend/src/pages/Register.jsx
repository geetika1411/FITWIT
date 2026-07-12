import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [activityLevel, setActivityLevel] = useState("");
  const [goal, setGoal] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "https://fitwit-k3of.onrender.com/api/auth/register",
        {
          name,
          email,
          password,
          age,
          gender,
          height,
          weight,
          activityLevel,
          goal,
        }
      );

      alert("Registration Successful");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Registration Failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1> Your FitWit</h1>
        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) =>
              setAge(e.target.value)
            }
          />

          <select
            value={gender}
            onChange={(e) =>
              setGender(e.target.value)
            }
          >
            <option value="">
              Select Gender
            </option>
            <option value="Male">
              Male
            </option>
            <option value="Female">
              Female
            </option>
          </select>

          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) =>
              setHeight(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) =>
              setWeight(e.target.value)
            }
          />

          <select
            value={activityLevel}
            onChange={(e) =>
              setActivityLevel(
                e.target.value
              )
            }
          >
            <option value="">
              Activity Level
            </option>
            <option value="Low">
              Low
            </option>
            <option value="Moderate">
              Moderate
            </option>
            <option value="High">
              High
            </option>
          </select>

          <select
            value={goal}
            onChange={(e) =>
              setGoal(e.target.value)
            }
          >
            <option value="">
              Select Goal
            </option>
            <option value="Muscle Gain">
              Muscle Gain
            </option>
            <option value="Weight Loss">
              Weight Loss
            </option>
            <option value="Maintain Weight">
              Maintain Weight
            </option>
          </select>

          <button type="submit">
            Register
          </button>
        </form>

        <p>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            style={{
              color: "#2563eb",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;