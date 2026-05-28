import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login(){

  const navigate = useNavigate();

  const [formData,setFormData] = useState({

    email:"",
    password:""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]:e.target.value

    });

  };

  const handleSubmit = async() => {

    try{

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login Successful");

      navigate("/");

    }catch(error){

      alert("Login Failed");

    }

  };

  return(

    <div className="min-h-screen flex justify-center items-center">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-100">

        <h1 className="text-4xl font-bold text-center mb-8 text-indigo-600">
          Login
        </h1>

        <div className="space-y-5">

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
            className="w-full bg-indigo-500 text-white py-4 rounded-xl"
          >
            Login
          </button>

        </div>

      </div>

    </div>

  );

}

export default Login;