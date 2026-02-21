import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
// import RegistrationPage from "./RegistrationPage";
import CustomerHomePage from "./pages/CustomerHomePage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrdersPage";
import AdminLogin from "./pages/LoginPage"; 
import AdminDashboard from "./pages/AdminDashboard";
import AuthPage from "./pages/AuthPage"; 

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/register" element={<AuthPage />} />
      <Route path="/customerhome" element={<CustomerHomePage />} />
      <Route path="/UserCartPage" element={<CartPage />} />
      <Route path="/orders" element={<OrderPage />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admindashboard" element={<AdminDashboard />} />
    </Routes>
  );
};

export default AppRoutes;
