import React, { useState, useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "../component/Footer";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [username, setUsername] = useState("");
  const [cartError, setCartError] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    if (username) {
      fetchCartCount();
    }
  }, [username]);

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        "http://localhost:9090/api/orders",
        { credentials: "include" }
      );

      if (!response.ok)
        throw new Error("Failed to fetch orders");

      const data = await response.json();

      setOrders(data.products || []);
      setUsername(data.username || "Guest");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCartCount = async () => {
    setIsCartLoading(true);

    try {
      const response = await fetch(
        `http://localhost:9090/api/cart/items/count?username=${username}`,
        { credentials: "include" }
      );

      const count = await response.json();
      setCartCount(count);
      setCartError(false);

    } catch {
      setCartError(true);
    } finally {
      setIsCartLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Header
        cartCount={
          isCartLoading
            ? "..."
            : cartError
            ? "!"
            : cartCount
        }
        username={username}
      />

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Your Orders
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            View your purchase history
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-gray-500 text-sm">
            Loading orders...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && orders.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
            <p className="text-gray-600">
              No orders found.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Start shopping to see your orders here.
            </p>
          </div>
        )}

        {/* Orders Grid */}
        {!loading && !error && orders.length > 0 && (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order.order_id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 hover:shadow-md transition"
              >
                {/* Order Header */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-800">
                    Order ID: {order.order_id}
                  </h3>
                </div>

                {/* Order Body */}
                <div className="flex flex-col sm:flex-row gap-6">

                  <img
                    src={order.image_url}
                    alt={order.name}
                    className="w-28 h-28 object-cover rounded-lg border border-gray-200"
                  />

                  <div className="flex-1 space-y-1 text-sm text-gray-600">

                    <p className="font-medium text-gray-800">
                      {order.name}
                    </p>

                    <p>{order.description}</p>

                    <p>
                      Quantity:
                      <span className="ml-1 font-medium text-gray-800">
                        {order.quantity}
                      </span>
                    </p>

                    <p>
                      Price per Unit:
                      <span className="ml-1 font-medium text-gray-800">
                        ₹{order.price_per_unit.toFixed(2)}
                      </span>
                    </p>

                    <p>
                      Total:
                      <span className="ml-1 font-semibold text-indigo-600">
                        ₹{order.total_price.toFixed(2)}
                      </span>
                    </p>

                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

      </main>

      <Footer />

    </div>
  );
}