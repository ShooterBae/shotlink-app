import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Calendar, Heart, MessageSquare, CheckCircle, Clock } from "lucide-react";

interface Booking {
  id: string;
  clientId: string;
  creativeId: string;
  serviceType: string;
  location: string;
  date: string;
  duration: number;
  totalPrice: number;
  status: string;
  creative: {
    id: string;
    name: string;
    email: string;
  };
}

export default function ClientDashboard() {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [savedCreatives, setSavedCreatives] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        const res = await fetch(`/api/bookings/user/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        // Filter bookings where user is the client
        const clientBookings = data.filter((b: Booking) => b.clientId === user.id);
        setBookings(clientBookings);
      } catch (error) {
        console.error("Failed to fetch bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, token]);

  const upcomingBookings = bookings.filter(
    (b) => b.status === "confirmed" && new Date(b.date) > new Date()
  );
  const pastBookings = bookings.filter(
    (b) => b.status === "completed" || new Date(b.date) < new Date()
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">My Bookings</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button className="px-4 py-2 font-semibold text-purple-600 border-b-2 border-purple-600">
            Upcoming ({upcomingBookings.length})
          </button>
          <button className="px-4 py-2 font-semibold text-gray-600 hover:text-gray-900">
            Past ({pastBookings.length})
          </button>
          <button className="px-4 py-2 font-semibold text-gray-600 hover:text-gray-900">
            Saved Creatives ({savedCreatives.length})
          </button>
        </div>

        {/* Upcoming Bookings */}
        <div className="space-y-4">
          {loading ? (
            <p className="text-gray-600">Loading bookings...</p>
          ) : upcomingBookings.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-600 mb-4">No upcoming bookings</p>
              <a href="/discovery" className="btn-primary">
                Find a Creative
              </a>
            </div>
          ) : (
            upcomingBookings.map((booking) => (
              <div
                key={booking.id}
                className="card flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div>
                  <h3 className="text-xl font-bold mb-2">{booking.creative.name}</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      {new Date(booking.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      {booking.duration}h • {booking.serviceType}
                    </div>
                    <div className="col-span-2">{booking.location}</div>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-600 mb-4">
                    ${booking.totalPrice}
                  </p>
                  <div className="flex gap-2">
                    <button className="btn-secondary text-sm flex items-center gap-2">
                      <MessageSquare size={16} />
                      Message
                    </button>
                    <button className="btn-secondary text-sm flex items-center gap-2">
                      <Heart size={16} />
                      Save
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Past Bookings */}
        {pastBookings.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Past Bookings</h2>
            <div className="space-y-4">
              {pastBookings.map((booking) => (
                <div key={booking.id} className="card flex items-center justify-between opacity-75">
                  <div>
                    <h3 className="text-lg font-bold">{booking.creative.name}</h3>
                    <p className="text-gray-600 text-sm">
                      {new Date(booking.date).toLocaleDateString()} • {booking.serviceType}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-purple-600 mb-2">
                      ${booking.totalPrice}
                    </p>
                    <button className="btn-secondary text-sm">Leave Review</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
