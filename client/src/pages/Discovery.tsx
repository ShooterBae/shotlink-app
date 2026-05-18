import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Star, Camera, Video, Search, Filter } from "lucide-react";

interface Creative {
  id: string;
  userId: string;
  bio: string;
  location: string;
  hourlyRate: number;
  services: string[];
  rating: number;
  reviewCount: number;
  profileImage?: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export default function Discovery() {
  const [creatives, setCreatives] = useState<Creative[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");

  useEffect(() => {
    fetchCreatives();
  }, [search, location, service]);

  const fetchCreatives = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (location) params.append("location", location);
      if (service) params.append("service", service);

      const res = await fetch(`/api/creatives?${params}`);
      const data = await res.json();
      setCreatives(data);
    } catch (error) {
      console.error("Failed to fetch creatives:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search & Filter Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search size={20} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search creatives..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input pl-10"
              />
            </div>

            {/* Location */}
            <div className="relative">
              <MapPin size={20} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="input pl-10"
              />
            </div>

            {/* Service Type */}
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="input"
            >
              <option value="">All Services</option>
              <option value="Photography">Photography</option>
              <option value="Videography">Videography</option>
              <option value="Both">Both</option>
            </select>

            {/* Filter Button */}
            <button className="btn-secondary flex items-center justify-center gap-2">
              <Filter size={20} />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading creatives...</p>
          </div>
        ) : creatives.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No creatives found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {creatives.map((creative) => (
              <div key={creative.userId} className="card hover:shadow-lg transition-shadow">
                {/* Profile Image */}
                <div className="bg-gray-200 rounded-lg h-48 mb-4 flex items-center justify-center">
                  {creative.profileImage ? (
                    <img
                      src={creative.profileImage}
                      alt={creative.user.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <Camera size={48} className="text-gray-400" />
                  )}
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold mb-1">{creative.user.name}</h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{creative.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-sm text-gray-600">({creative.reviewCount} reviews)</span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <MapPin size={16} />
                  <span className="text-sm">{creative.location}</span>
                </div>

                {/* Services */}
                <div className="flex gap-2 mb-4">
                  {creative.services.map((svc) => (
                    <span
                      key={svc}
                      className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {svc === "Photography" ? (
                        <Camera size={14} />
                      ) : (
                        <Video size={14} />
                      )}
                      {svc}
                    </span>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{creative.bio}</p>

                {/* Rate & CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-purple-600">
                    ${creative.hourlyRate}/hr
                  </span>
                  <Link
                    to={`/booking/${creative.userId}`}
                    className="btn-primary text-sm"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
