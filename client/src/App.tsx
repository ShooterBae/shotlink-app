import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Discovery from "./pages/Discovery";
import CreativeProfile from "./pages/CreativeProfile";
import CreativeDashboard from "./pages/CreativeDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import BookingFlow from "./pages/BookingFlow";
import Pricing from "./pages/Pricing";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!user) return <Navigate to="/signin" />;

  return <>{children}</>;
}

function AppContent() {
  const { user } = useAuth();

  return (
    <div style={{ background: "var(--bg-dark)" }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/signup" element={!user ? <SignUp /> : <Navigate to="/" />} />
        <Route path="/signin" element={!user ? <SignIn /> : <Navigate to="/" />} />
        <Route path="/discovery" element={<Discovery />} />
        <Route path="/creative/:id" element={<CreativeProfile />} />
        <Route
          path="/dashboard/creative"
          element={
            <ProtectedRoute>
              <CreativeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/client"
          element={
            <ProtectedRoute>
              <ClientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/booking/:creativeId"
          element={
            <ProtectedRoute>
              <BookingFlow />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
