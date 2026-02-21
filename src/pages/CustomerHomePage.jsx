import React, { useState, useEffect } from "react";
import { CategoryNavigation } from "../component/CategoryNavigation";
import { ProductList } from "../component/ProductList";
import { Footer } from "../component/Footer";
import { Header } from "./Header";

export default function CustomerHomePage() {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [username, setUsername] = useState("");
  const [cartError, setCartError] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    if (username) {
      fetchCartCount();
    }
  }, [username]);

  const fetchProducts = async (category = "") => {
    try {
      const response = await fetch(
        `http://localhost:9090/api/products${
          category ? `?category=${category}` : "?category=Shirts"
        }`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (data) {
        setUsername(data.user?.name || "Guest");
        setProducts(data.products || []);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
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
    } catch (error) {
      console.error("Error fetching cart count:", error);
      setCartError(true);
    } finally {
      setIsCartLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    fetchProducts(category);
  };

  const handleAddToCart = async (productId) => {
    if (!username) {
      console.error("Username is required to add items to the cart");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:9090/api/cart/add",
        {
          credentials: "include",
          method: "POST",
          body: JSON.stringify({ username, productId }),
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.ok) {
        fetchCartCount();
      } else {
        console.error("Failed to add product to cart");
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Header */}
      <Header
        cartCount={
          isCartLoading ? "..." : cartError ? "!" : cartCount
        }
        username={username}
      />

      {/* Category Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <CategoryNavigation
            onCategoryClick={handleCategoryClick}
          />
        </div>
      </section>

      {/* Products Section */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProductList
            products={products}
            onAddToCart={handleAddToCart}
          />
        </div>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}