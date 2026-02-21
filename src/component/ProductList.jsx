import React from "react";

export function ProductList({ products, onAddToCart }) {
  if (!products || products.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-500 text-lg">
          No products available.
        </p>
      </div>
    );
  }

  return (
    <div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {products.map((product) => (
          <div
            key={product.product_id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition duration-300 flex flex-col"
          >
            
            {/* Product Image */}
            <div className="aspect-square overflow-hidden rounded-t-xl bg-gray-100">
              <img
                src={product.images?.[0]}
                alt={product.name}
                loading="lazy"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x300?text=No+Image";
                }}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col flex-1 p-4">

              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {product.name}
              </h3>

              <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                {product.description}
              </p>

              <div className="mt-auto">

                <p className="text-indigo-600 font-bold text-lg mb-3">
                  ₹{product.price}
                </p>

                <button
                  onClick={() =>
                    onAddToCart(product.product_id)
                  }
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition font-medium"
                >
                  Add to Cart
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}