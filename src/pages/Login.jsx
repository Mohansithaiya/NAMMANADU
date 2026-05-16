import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );
      localStorage.setItem(
  "token",
  response.data.token
);

localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);

      navigate("/dashboard");

      console.log(response.data);

    } catch (error) {

      const message =
        error.response?.data?.message ||
        error.message ||
        "Login Failed";

      alert(message);

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#050505",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#111",
          padding: "40px",
          borderRadius: "20px",
          width: "350px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          boxShadow: "0 0 20px rgba(255,215,0,0.2)",
        }}
      >

        <h1
          style={{
            color: "#ffd700",
            textAlign: "center",
          }}
        >
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button
          type="submit"
          style={buttonStyle}
        >
          Login
        </button>

      </form>

    </div>

  );
}

const inputStyle = {
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  outline: "none",
  fontSize: "15px",
};

const buttonStyle = {
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  background: "#ffd700",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px",
};

export default Login;