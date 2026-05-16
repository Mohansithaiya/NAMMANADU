import { useState } from "react";
import axios from "axios";

function Signup() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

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
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert(response.data.message);

      console.log("SUCCESS:", response.data);

      // Clear form after success
      setFormData({
        name: "",
        email: "",
        password: "",
      });

    } catch (error) {

      console.log("FULL ERROR:", error);

      // Safe error handling
      const message =
        error.response?.data?.message ||
        error.message ||
        "Server Error";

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
            marginBottom: "10px",
          }}
        >
          Signup
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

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
          Create Account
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

export default Signup;