import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useravatar from "../assets/useravathar.png";

export function ProfileDropdown({ username }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch(
        "http://localhost:9090/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (response.ok) {
        navigate("/");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div
      className="relative"
      ref={dropdownRef}
    >
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex items-center gap-2
          px-3 py-2
          rounded-lg
          hover:bg-gray-100
          focus:outline-none
          focus:ring-2
          focus:ring-indigo-500
          focus:ring-offset-2
          transition
        "
      >
        <img
          src={useravatar}
          alt="User Avatar"
          onError={(e) =>
            (e.currentTarget.style.display = "none")
          }
          className="w-8 h-8 rounded-full object-cover border border-gray-300"
        />

        <span className="text-sm font-medium text-gray-700">
          {username || "Guest"}
        </span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="
            absolute right-0 mt-2
            w-48
            bg-white
            border border-gray-200
            rounded-xl
            shadow-lg
            py-2
            z-50
          "
        >
          <button
            onClick={() => {
              navigate("/profile");
              setIsOpen(false);
            }}
            className="
              w-full text-left px-4 py-2
              text-sm text-gray-700
              hover:bg-gray-50
              transition
            "
          >
            Profile
          </button>

          <button
            onClick={() => {
              navigate("/orders");
              setIsOpen(false);
            }}
            className="
              w-full text-left px-4 py-2
              text-sm text-gray-700
              hover:bg-gray-50
              transition
            "
          >
            Orders
          </button>

          <div className="border-t border-gray-200 my-1"></div>

          <button
            onClick={handleLogout}
            className="
              w-full text-left px-4 py-2
              text-sm text-red-500
              hover:bg-red-50
              transition
            "
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}