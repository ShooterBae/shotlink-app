import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Mail, Lock, AlertCircle } from "lucide-react";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/discovery");
    } catch (err: any) {
      setError(err.message || "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh" }} className="flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="card">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
            <p style={{ color: "var(--text-secondary)" }}>Sign in to your ShotLink account</p>
          </div>

          {error && (
            <div style={{ background: "rgba(239, 68, 68, 0.1)", borderLeft: "4px solid #ef4444" }} className="p-4 rounded mb-6 flex gap-3">
              <AlertCircle style={{ color: "#fca5a5", flexShrink: 0 }} size={20} />
              <p style={{ color: "#fca5a5", fontSize: "0.9rem" }}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
                Email
              </label>
              <div className="relative">
                <Mail size={18} style={{ color: "var(--text-muted)" }} className="absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input pl-10"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={18} style={{ color: "var(--text-muted)" }} className="absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input pl-10"
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div style={{ borderTop: "1px solid var(--border-color)", marginTop: "1.5rem", paddingTop: "1.5rem", textAlign: "center" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Don't have an account?{" "}
              <Link to="/signup" style={{ color: "var(--purple-primary)" }} className="hover:underline">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
