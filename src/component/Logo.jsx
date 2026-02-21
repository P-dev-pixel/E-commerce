import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Logo() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/customerhome")}
      className="
        flex items-center gap-2
        group
        focus:outline-none
        focus:ring-2
        focus:ring-indigo-500
        focus:ring-offset-2
        rounded-lg
      "
    >
      <img
        src={logo}
        alt="SalesSavvy Logo"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        className="h-8 w-8 object-contain"
      />

      <span className="
        text-lg
        font-bold
        text-gray-800
        group-hover:text-indigo-600
        transition
      ">
        SalesSavvy
      </span>
    </button>
  );
}