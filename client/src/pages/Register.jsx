import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      alert("Registration Failed");

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-[#f5f7ff]">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-100">

        <h1 className="text-4xl font-bold text-center mb-8 text-purple-600">
          Register
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border p-4 rounded-xl"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-purple-500 text-white py-4 rounded-xl"
          >
            Register
          </button>

        </div>

      </div>

    </div>

  );

}

export default Register;