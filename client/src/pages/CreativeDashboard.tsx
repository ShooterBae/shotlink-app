import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Calendar, DollarSign, Users, Star, CheckCircle, Clock } from "lucide-react";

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
  client: {
    id: string;
    name: string;
    email: string;
  };
}

export default function CreativeDashboard() {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEarnings: 0,
    completedBookings: 0,
    upcomingBookings: 0,
    rating: 5.0,
  });

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        const res = await fetch(`/api/bookings/user/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        // Filter bookings where user is the creative
        const creativeBookings = data.filter((b: Booking) => b.creativeId === user.id);
        setBookings(creativeBookings);

        // Calculate stats
        const completed = creativeBookings.filter((b: Booking) => b.status === "completed").length;
        const upcoming = creativeBookings.filter((b: Booking) => b.status === "confirmed").length;
        const earnings = creativeBookings
          .filter((b: Booking) => b.status === "completed")
          .reduce((sum: number, b: Booking) => sum + b.totalPrice, 0);

        setStats({
          totalEarnings: earnings,
          completedBookings: completed,
          upcomingBookings: upcoming,
          rating: 4.8,
        });
      } catch (error) {
        console.error("Failed to fetch bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, token]);

  const handleConfirm = async (bookingId: string) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: "confirmed" }),
      });

      if (res.ok) {
        setBookings(
          bookings.map((b) => (b.id === bookingId ? { ...b, status: "confirmed" } : b))
        );
      }
    } catch (error) {
      console.error("Failed to confirm booking:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Creator Dashboard</h1>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: <DollarSign size={32} />, label: "Total Earnings", value: `$${stats.totalEarnings}` },
            { icon: <CheckCircle size={32} />, label: "Completed", value: stats.completedBookings },
            { icon: <Calendar size={32} />, label: "Upcoming", value: stats.upcomingBookings },
            { icon: <Star size={32} />, label: "Rating", value: `${stats.rating}/5` },
          ].map((stat, i) => (
            <div key={i} className="card">
              <div className="text-purple-600 mb-2">{stat.icon}</div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Bookings */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-6">Booking Requests</h2>

          {loading ? (
            <p className="text-gray-600">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <p className="text-gray-600">No bookings yet</p>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-gray-200 rounded-lg p-4 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-bold text-lg">{booking.client.name}</h3>
                    <p className="text-gray-600 text-sm">
                      {booking.serviceType} • {booking.location}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {new Date(booking.date).toLocaleDateString()} • {booking.duration}h
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-purple-600 mb-2">
                      ${booking.totalPrice}
                    </p>
                    <div className="flex gap-2">
                      {booking.status === "pending" && (
                        <>
                          <button
                            onClick={() => handleConfirm(booking.id)}
                            className="btn-primary text-sm"
                          >
                            Confirm
                          </button>
                          <button className="btn-secondary text-sm">Decline</button>
                        </>
                      )}
                      {booking.status === "confirmed" && (
                        <span className="flex items-center gap-1 text-green-600 font-semibold">
                          <CheckCircle size={16} />
                          Confirmed
                        </span>
                      )}
                      {booking.status === "completed" && (
                        <span className="flex items-center gap-1 text-blue-600 font-semibold">
                          <CheckCircle size={16} />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
