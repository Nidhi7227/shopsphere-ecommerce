import { useEffect, useState } from "react";
import axios from "axios";
function Cart() {

  const [cart, setCart] = useState([]);

  useEffect(() => {

    const storedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(storedCart);

  }, []);

  const removeItem = (index) => {

    const updatedCart = [...cart];

    updatedCart.splice(index, 1);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

  };

  const total = cart.reduce(
    (acc, item) => acc + item.price,
    0
  );

  return (

    <div className="min-h-screen p-10">

      <h1 className="text-5xl font-bold text-indigo-600 mb-10">
        Shopping Cart
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        <div className="space-y-6">

          {cart.map((item, index) => (

            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow-xl flex gap-5 items-center"
            >

              <img
                src={item.image}
                className="w-32 h-32 object-cover rounded-2xl"
              />

              <div className="flex-1">

                <h2 className="text-2xl font-bold">
                  {item.name}
                </h2>

                <p className="text-indigo-600 text-xl mt-2">
                  ₹{item.price}
                </p>

              </div>

              <button
                onClick={() => removeItem(index)}
                className="bg-red-500 text-white px-4 py-2 rounded-xl"
              >
                Remove
              </button>

            </div>

          ))}

        </div>

        <div className="bg-white p-10 rounded-3xl shadow-xl h-fit">

          <h2 className="text-4xl font-bold mb-8">
            Order Summary
          </h2>

          <p className="text-2xl mb-6">
            Total Items: {cart.length}
          </p>

          <p className="text-3xl font-bold text-indigo-600 mb-10">
            ₹{total}
          </p>

          <button
  onClick={async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/orders",
        {
          products: cart,
          total: total
        }
      );

      alert("Order Placed Successfully");

      localStorage.removeItem("cart");

      window.location.reload();

    } catch (error) {

      console.log(error);

    }

  }}
  className="w-full bg-indigo-500 text-white py-4 rounded-2xl text-xl"
>
  Checkout
</button>

        </div>

      </div>

    </div>

  );

}

export default Cart;