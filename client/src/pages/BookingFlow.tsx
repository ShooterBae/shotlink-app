import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Calendar, Clock, MapPin, DollarSign, AlertCircle } from "lucide-react";

export default function BookingFlow() {
  const { creativeId } = useParams<{ creativeId: string }>();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [serviceType, setServiceType] = useState("Photography");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState(1);
  const [notes, setNotes] = useState("");
  const [creative, setCreative] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!creativeId) return;

    const fetchCreative = async () => {
      try {
        const res = await fetch(`/api/creatives/${creativeId}`);
        const data = await res.json();
        setCreative(data);
      } catch (error) {
        console.error("Failed to fetch creative:", error);
      }
    };

    fetchCreative();
  }, [creativeId]);

  const totalPrice = creative ? creative.hourlyRate * duration : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          creativeId,
          serviceType,
          location,
          date,
          duration: parseInt(duration.toString()),
          notes,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect to payment
        navigate(`/payment/${data.id}`);
      } else {
        setError(data.error || "Booking failed");
      }
    } catch (err: any) {
      setError(err.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (!creative) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="md:col-span-2">
            <div className="card">
              <h1 className="text-3xl font-bold mb-6">Book {creative.user.name}</h1>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex gap-3">
                  <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                  <p className="text-red-700">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Service Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Service Type</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="input"
                  >
                    {creative.services.map((svc: string) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Location</label>
                  <div className="relative">
                    <MapPin size={20} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter location"
                      className="input pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Date</label>
                  <div className="relative">
                    <Calendar size={20} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="datetime-local"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="input pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Duration (hours)</label>
                  <div className="relative">
                    <Clock size={20} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="number"
                      min="1"
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="input pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Additional Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell the creative about your project..."
                    className="input h-24"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Continue to Payment"}
                </button>
              </form>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="card sticky top-20">
              <h2 className="text-xl font-bold mb-4">Booking Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div>
                  <p className="text-gray-600 text-sm">Creative</p>
                  <p className="font-semibold">{creative.user.name}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm">Service</p>
                  <p className="font-semibold">{serviceType}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm">Duration</p>
                  <p className="font-semibold">{duration} hour{duration !== 1 ? "s" : ""}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm">Hourly Rate</p>
                  <p className="font-semibold">${creative.hourlyRate}/hr</p>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Total:</span>
                <span className="text-2xl font-bold text-purple-600">
                  <DollarSign className="inline" size={24} />
                  {totalPrice}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
