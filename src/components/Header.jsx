import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [cartCount, setCartCount] = useState(0); // placeholder for now

  return (
    <header className="bg-white shadow-md py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-pink-600">
          KidsEarth
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-6">
          <Link to="/" className="text-gray-700 hover:text-pink-600">Home</Link>&nbsp;&nbsp;&nbsp;
          <Link to="/about" className="text-gray-700 hover:text-pink-600">About</Link>&nbsp;&nbsp;&nbsp;
          <Link to="/products" className="text-gray-700 hover:text-pink-600">Products</Link>&nbsp;&nbsp;&nbsp;
        </nav>
      </div>
    </header>
  );
}

export default Header;
