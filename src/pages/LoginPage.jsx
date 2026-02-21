import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignIn = async (e) => {

    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required");
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(
        "http://localhost:9090/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ username, password }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        if (data.role === "CUSTOMER")
          navigate("/customerhome");

        else if (data.role === "ADMIN")
          navigate("/admindashboard");

        else
          navigate("/");

      } else {

        setError(
          data.error || "Invalid username or password"
        );

      }

    } catch {

      setError("Server error. Please try again.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      {/* Container */}
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">
            Admin Login
          </h1>

          <p className="text-sm text-gray-500 text-center mb-6">
            Enter your credentials to access dashboard
          </p>


          {/* Error */}
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2 rounded-lg">
              {error}
            </div>
          )}


          {/* Form */}
          <form
            onSubmit={handleSignIn}
            className="space-y-4"
          >

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                className="
                  w-full
                  px-4 py-2
                  border border-gray-300
                  rounded-lg
                  focus:outline-none
                  focus:ring-2
                  focus:ring-indigo-500
                  focus:border-indigo-500
                  transition
                "
              />
            </div>


            {/* Password */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="
                  w-full
                  px-4 py-2
                  border border-gray-300
                  rounded-lg
                  focus:outline-none
                  focus:ring-2
                  focus:ring-indigo-500
                  focus:border-indigo-500
                  transition
                "
              />

            </div>


            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                bg-indigo-600
                text-white
                py-2.5
                rounded-lg
                font-medium
                hover:bg-indigo-700
                focus:outline-none
                focus:ring-2
                focus:ring-indigo-500
                focus:ring-offset-2
                transition
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loading ? "Signing in..." : "Enter as Admin"}
            </button>

          </form>


          {/* Footer */}
          <div className="text-center mt-6">

            <button
              onClick={() => navigate("/")}
              className="
                text-sm
                text-indigo-600
                hover:text-indigo-700
                font-medium
              "
            >
              Not Admin? Login as User
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}