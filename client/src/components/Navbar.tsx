import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
              S
            </div>
            <span className="font-bold text-xl text-gray-900">ShotLink</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/discovery" className="text-gray-700 hover:text-purple-600 transition">
              Find Creatives
            </Link>

            {user ? (
              <>
                <span className="text-sm text-gray-600">Welcome, {user.name}</span>
                <Link
                  to={user.role === "creative" ? "/dashboard/creative" : "/dashboard/client"}
                  className="text-gray-700 hover:text-purple-600 transition"
                >
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn-secondary text-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" className="btn-secondary text-sm">
                  Sign In
                </Link>
                <Link to="/signup" className="btn-primary text-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/discovery" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Find Creatives
            </Link>
            {user ? (
              <>
                <Link
                  to={user.role === "creative" ? "/dashboard/creative" : "/dashboard/client"}
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                  Sign In
                </Link>
                <Link to="/signup" className="block px-4 py-2 text-purple-600 font-semibold">
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
