import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border-color)" }} className="sticky top-0 z-50">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold">
            <span className="text-gradient">ShotLink</span>
            <div className="text-xs text-text-muted">by Big Hazzard</div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {user ? (
            <>
              <Link to="/discovery" style={{ color: "var(--text-secondary)" }} className="hover:text-purple-400 transition">
                Browse
              </Link>
              <Link
                to={user.role === "creative" ? "/dashboard/creative" : "/dashboard/client"}
                style={{ color: "var(--text-secondary)" }}
                className="hover:text-purple-400 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="btn-secondary flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" style={{ color: "var(--text-secondary)" }} className="hover:text-purple-400 transition">
                Sign In
              </Link>
              <Link to="/signup" className="btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          style={{ color: "var(--text-primary)" }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{ background: "var(--bg-darker)" }} className="md:hidden border-t border-border-color">
          <div className="container py-4 flex flex-col gap-4">
            {user ? (
              <>
                <Link to="/discovery" style={{ color: "var(--text-secondary)" }}>
                  Browse
                </Link>
                <Link
                  to={user.role === "creative" ? "/dashboard/creative" : "/dashboard/client"}
                  style={{ color: "var(--text-secondary)" }}
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-secondary w-full flex items-center justify-center gap-2"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" className="btn-secondary w-full text-center">
                  Sign In
                </Link>
                <Link to="/signup" className="btn-primary w-full text-center">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
