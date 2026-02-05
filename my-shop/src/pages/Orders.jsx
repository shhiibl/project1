import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config";

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!user) {
          setError("Please log in to view your orders.");
          setLoading(false);
          return;
        }

        const res = await fetch(`${API_URL}/orders?userId=${user.id}`);
        if (!res.ok) throw new Error("Failed to fetch orders");

        const data = await res.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading)
    return (
      <div className="pt-32 text-center text-gray-600 text-lg">Loading...</div>
    );

  if (error)
    return (
      <div className="pt-32 text-center text-red-500 text-lg">{error}</div>
    );

  if (orders.length === 0)
    return (
      <div className="pt-32 text-center text-gray-700 text-lg">
        You haven’t placed any orders yet.
      </div>
    );

  return (
    <div className="pt-24 max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-semibold mb-6 text-center text-gray-900">
        My Orders
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition"
          >
            {/* Order Header */}
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-lg font-semibold text-gray-800">
                Order #{order.id}
              </h2>
              <span
                className={`px-2 py-1 text-xs font-semibold rounded ${
                  order.status === "Processing"
                    ? "bg-yellow-100 text-yellow-700"
                    : order.status === "Delivered"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {order.status}
              </span>
            </div>

            {/* User Info */}
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Customer:</span>{" "}
              {order.userName || user.name}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-medium">Date:</span>{" "}
              {new Date(order.date).toLocaleString()}
            </p>

            {/* Items */}
            <div className="space-y-2 mb-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div>
                    <p className="text-sm text-gray-800">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      ₹{item.price.toLocaleString()}
                      {item.quantity ? ` × ${item.quantity}` : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            
            <div className="flex justify-between items-center border-t pt-3">
              <p className="font-semibold text-gray-800">
                Total: ₹{order.total.toLocaleString()}
              </p>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded ${
                  order.paymentMethod === "cod"
                    ? "bg-yellow-100 text-yellow-700"
                    : order.paymentMethod === "upi"
                    ? "bg-green-100 text-green-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {order.paymentMethod.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
