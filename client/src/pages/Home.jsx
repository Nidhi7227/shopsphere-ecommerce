import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  // FETCH PRODUCTS
  const fetchProducts = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProducts();

  }, []);

  // ADD TO CART
  const addToCart = (product) => {

    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    existingCart.push(product);

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    alert("Product Added To Cart");

  };

  return (

    <div className="min-h-screen">

      {/* NAVBAR */}

      <nav className="bg-linear-to-r from-indigo-500 to-purple-500 p-5 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-white">
          ShopSphere
        </h1>

        <div className="flex gap-4">

  <button
    onClick={() => navigate("/cart")}
    className="bg-white px-5 py-2 rounded-xl font-semibold"
  >
    Cart
  </button>

  <button
    onClick={() => navigate("/orders")}
    className="bg-white px-5 py-2 rounded-xl font-semibold"
  >
    Orders
  </button>

  <button
    onClick={() => navigate("/admin")}
    className="bg-white px-5 py-2 rounded-xl font-semibold"
  >
    Admin
  </button>

  <button
    onClick={() => navigate("/login")}
    className="bg-white px-5 py-2 rounded-xl font-semibold"
  >
    Login
  </button>

  <button
    onClick={() => navigate("/register")}
    className="bg-white px-5 py-2 rounded-xl font-semibold"
  >
    Register
  </button>

</div>

      </nav>

      {/* PRODUCTS */}

      <div className="p-10 grid md:grid-cols-3 gap-10">

        {products.map((product) => (

          <div
            key={product._id}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300"
          >

            <img
              src={product.image}
              className="h-64 w-full object-cover rounded-t-3xl"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                {product.name}
              </h2>

              <p className="text-indigo-600 text-xl mt-3 font-semibold">
                ₹{product.price}
              </p>

              <p className="text-gray-500 mt-3">
                {product.description}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-5 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-3 rounded-xl w-full"
              >
                Add To Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Home;