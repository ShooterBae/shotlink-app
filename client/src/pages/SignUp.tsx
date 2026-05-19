import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Mail, Lock, User, AlertCircle, Camera, Users } from "lucide-react";

export default function SignUp() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState<"client" | "creative">(
    (searchParams.get("role") as "client" | "creative") || ""
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select a role");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await signup(email, password, `${firstName} ${lastName}`, role);
      navigate(role === "creative" ? "/dashboard/creative" : "/dashboard/client");
    } catch (err: any) {
      setError(err.message || "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh" }} className="py-20">
      <div className="container max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Join ShotLink</h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Start your creative journey or find top talent today
          </p>
        </div>

        {/* Role Selection */}
        {!role ? (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                role: "creative",
                title: "I'm a Creative",
                desc: "Photographer or Videographer",
                icon: <Camera size={40} />,
              },
              {
                role: "client",
                title: "I'm Looking to Book",
                desc: "Find creatives for my project",
                icon: <Users size={40} />,
              },
            ].map((option) => (
              <button
                key={option.role}
                onClick={() => setRole(option.role as "client" | "creative")}
                className="card text-center hover:scale-105 transition-transform"
                style={{
                  border: "2px solid var(--border-color)",
                  cursor: "pointer",
                }}
              >
                <div style={{ color: "var(--purple-primary)" }} className="flex justify-center mb-4">
                  {option.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{option.title}</h3>
                <p style={{ color: "var(--text-muted)" }}>{option.desc}</p>
              </button>
            ))}
          </div>
        ) : (
          <>
            {/* Sign Up Form */}
            <div className="card max-w-md mx-auto">
              <div className="mb-6">
                <button
                  onClick={() => setRole("")}
                  style={{ color: "var(--purple-primary)" }}
                  className="text-sm hover:underline"
                >
                  ← Change role
                </button>
              </div>

              {error && (
                <div style={{ background: "rgba(239, 68, 68, 0.1)", borderLeft: "4px solid #ef4444" }} className="p-4 rounded mb-6 flex gap-3">
                  <AlertCircle style={{ color: "#fca5a5", flexShrink: 0 }} size={20} />
                  <p style={{ color: "#fca5a5", fontSize: "0.9rem" }}>{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
                      First Name
                    </label>
                    <div className="relative">
                      <User size={18} style={{ color: "var(--text-muted)" }} className="absolute left-3 top-3" />
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="John"
                        className="input pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
                      Last Name
                    </label>
                    <div className="relative">
                      <User size={18} style={{ color: "var(--text-muted)" }} className="absolute left-3 top-3" />
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Doe"
                        className="input pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>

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

                {/* Confirm Password */}
                <div>
                  <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock size={18} style={{ color: "var(--text-muted)" }} className="absolute left-3 top-3" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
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
                  {loading ? "Creating account..." : "Sign Up"}
                </button>
              </form>

              <div style={{ borderTop: "1px solid var(--border-color)", marginTop: "1.5rem", paddingTop: "1.5rem", textAlign: "center" }}>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                  Already have an account?{" "}
                  <Link to="/signin" style={{ color: "var(--purple-primary)" }} className="hover:underline">
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
