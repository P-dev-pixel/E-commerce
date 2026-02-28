import React, { useEffect, useState } from "react";
import { Header } from "./Header";
import { Footer } from "../component/Footer";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const response = await fetch(
        "http://localhost:9090/api/cart/items",
        { credentials: "include" }
      );

      if (!response.ok)
        throw new Error("Failed to fetch cart");

      const data = await response.json();

      setCartItems(data?.cart?.products || []);
      setUsername(data?.username || "");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    await fetch("http://localhost:9090/api/cart/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ username, productId }),
    });

    setCartItems((prev) =>
      prev.filter((item) => item.product_id !== productId)
    );
  };

  const handleQuantityChange = async (productId, quantity) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    await fetch("http://localhost:9090/api/cart/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ username, productId, quantity }),
    });

    setCartItems((prev) =>
      prev.map((item) =>
        item.product_id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const subtotal = cartItems.reduce(
    (acc, item) =>
      acc + item.price_per_unit * item.quantity,
    0
  );

  const shipping = 199;

  const total = subtotal + shipping;
  const totalProducts = cartItems.length;
  const handleCheckout = async () => {
  try {
    const requestBody = {
      totalAmount: subtotal,
      cartItems: cartItems.map((item) => ({
        productId: item.product_id,
        quantity: item.quantity,
        price: item.price_per_unit,
      })),
    };

    // 1️⃣ Create order in backend
    const response = await fetch(
      "http://localhost:9090/api/payment/create",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) throw new Error("Order creation failed");

    const razorpayOrderId = await response.text();

    // 2️⃣ Razorpay options
    const options = {
      key: "rzp_test_LqWBBDbgwot5lh", // Replace with YOUR key
      amount: parseFloat(subtotal) * 100, // must be number
      currency: "INR",
      name: "SalesSavvy",
      description: "Order Payment",
      order_id: razorpayOrderId,

      handler: async function (response) {
        // 3️⃣ Verify payment in backend
        const verifyResponse = await fetch(
          "http://localhost:9090/api/payment/verify",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          }
        );

        if (verifyResponse.ok) {
          alert("Payment Successful!");
          navigate("/customerhome");
        } else {
          alert("Payment verification failed.");
        }
      },

      theme: {
        color: "#4f46e5", 
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();

  } catch (error) {
    console.error("Checkout error:", error);
    alert("Payment failed. Try again.");
  }
};

  if (!loading && cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header cartCount={0} username={username} />
        <main className="flex-1 flex items-center justify-center">
          <div className="bg-white border border-gray-200 rounded-xl p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800">
              Your Cart is Empty
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              Add items to get started.
            </p>
            <button
              onClick={() => navigate("/customerhome")}
              className="mt-6 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Continue Shopping
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Header
        cartCount={totalProducts}
        username={username}
      />

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">

            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Shopping Cart
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {totalProducts} items in your cart
              </p>
            </div>

            {cartItems.map((item) => (
              <div
                key={item.product_id}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex flex-col sm:flex-row gap-6">

                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg border"
                  />

                  <div className="flex-1 flex flex-col justify-between">

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">

                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">

                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id,
                              item.quantity - 1
                            )
                          }
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          −
                        </button>

                        <span className="px-4 text-sm">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id,
                              item.quantity + 1
                            )
                          }
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          +
                        </button>

                      </div>

                      <span className="font-semibold text-indigo-600">
                        ₹
                        {(
                          item.price_per_unit *
                          item.quantity
                        ).toFixed(2)}
                      </span>

                      <button
                        onClick={() =>
                          handleRemoveItem(
                            item.product_id
                          )
                        }
                        className="text-sm text-red-500 hover:text-red-600"
                      >
                        Remove
                      </button>

                    </div>

                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm h-fit">

            <h2 className="text-lg font-semibold text-gray-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm text-gray-600">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-gray-800">
                <span>Total</span>
                <span className="text-indigo-600">
                  ₹{total.toFixed(2)}
                </span>
              </div>

            </div>

            <button
             onClick={handleCheckout}
              className="mt-6 w-full bg-indigo-600 text-white py-2.5 rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}