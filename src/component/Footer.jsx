import React from "react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Left Section */}
          <div>
            <h3 className="text-xl font-bold text-indigo-600 mb-2">
              SalesSavvy
            </h3>
            <p className="text-gray-600 text-sm max-w-sm">
              Your one-stop shop for quality products across fashion,
              electronics, and accessories.
            </p>
          </div>

          {/* Right Section */}
          <div className="flex flex-col sm:flex-row sm:justify-end gap-4 sm:gap-8 text-sm">
            <a
              href="#"
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              About Us
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              Contact
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              Privacy Policy
            </a>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} SalesSavvy. All rights reserved.
        </div>
      </div>

    </footer>
  );
}