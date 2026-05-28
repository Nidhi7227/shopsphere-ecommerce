import { useEffect,useState } from "react";
import axios from "axios";

function Orders(){

  const [orders,setOrders] = useState([]);

  const fetchOrders = async() => {

    const res = await axios.get(
      "http://localhost:5000/api/orders"
    );

    setOrders(res.data);

  };

  useEffect(()=>{

    fetchOrders();

  },[]);

  return(

    <div className="min-h-screen p-10 bg-[#f5f7ff]">

      <h1 className="text-5xl font-bold text-purple-600 mb-10">
        Orders
      </h1>

      <div className="space-y-6">

        {orders.map((order)=>(

          <div
            key={order._id}
            className="bg-white p-6 rounded-3xl shadow-xl"
          >

            <h2 className="text-2xl font-bold">
              Total: ₹{order.total}
            </h2>

            <p className="mt-3 text-gray-500">
              Status: {order.status}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Orders;