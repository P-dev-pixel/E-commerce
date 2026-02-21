import React from "react";
import { CartIcon } from "../component/CartIcon";
import { ProfileDropdown } from "../component/ProfileDropdown";
import Logo from "../component/Logo";

export function Header({ cartCount, username }) {
  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 sm:gap-6">
          <CartIcon count={cartCount} />
          <ProfileDropdown username={username} />
        </div>

      </div>
    </header>
  );
}