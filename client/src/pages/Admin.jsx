import { useState } from "react";
import axios from "axios";

function Admin() {

  const [product,setProduct] = useState({

    name:"",
    price:"",
    image:"",
    description:""

  });

  const handleChange = (e) => {

    setProduct({

      ...product,
      [e.target.name]:e.target.value

    });

  };

  const addProduct = async() => {

    try{

      await axios.post(
        "http://localhost:5000/api/products",
        product
      );

      alert("Product Added");

    }catch(error){

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen p-10 bg-[#f5f7ff]">

      <h1 className="text-5xl font-bold text-indigo-600 mb-10">
        Admin Dashboard
      </h1>

      <div className="bg-white p-8 rounded-3xl shadow-xl">

        <h2 className="text-3xl font-semibold mb-6">
          Product Management
        </h2>

        <div className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            onChange={handleChange}
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            onChange={handleChange}
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            onChange={handleChange}
            className="w-full border p-4 rounded-xl"
          />

          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
            className="w-full border p-4 rounded-xl"
          ></textarea>

          <button
            onClick={addProduct}
            className="bg-indigo-500 text-white px-6 py-4 rounded-xl"
          >
            Add Product
          </button>

        </div>

      </div>

    </div>

  );

}

export default Admin;