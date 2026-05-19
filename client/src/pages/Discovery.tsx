import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Star, Camera, Video, Search, Filter, Heart } from "lucide-react";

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
  const [creatives, setCreatives] = useState<Creative[]>([
    // Mock data for demo
    {
      id: "1",
      userId: "user1",
      bio: "Professional photographer specializing in portraits and events",
      location: "Washington, DC",
      hourlyRate: 150,
      services: ["Portraits", "Events", "Music Videos"],
      rating: 4.9,
      reviewCount: 128,
      user: { id: "user1", name: "Taylor Morgan", email: "taylor@example.com" },
    },
    {
      id: "2",
      userId: "user2",
      bio: "Videographer with 10+ years of experience in commercial production",
      location: "Arlington, VA",
      hourlyRate: 200,
      services: ["Commercial", "Weddings", "Corporate"],
      rating: 4.8,
      reviewCount: 95,
      user: { id: "user2", name: "Alex Chen", email: "alex@example.com" },
    },
    {
      id: "3",
      userId: "user3",
      bio: "Creative director and photographer based in the DMV area",
      location: "Silver Spring, MD",
      hourlyRate: 175,
      services: ["Branding", "Product", "Lifestyle"],
      rating: 4.7,
      reviewCount: 82,
      user: { id: "user3", name: "Jordan Lee", email: "jordan@example.com" },
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const services = ["All", "Portraits", "Events", "Music Videos", "Commercial", "Branding"];
  const locations = ["All", "Washington, DC", "Arlington, VA", "Silver Spring, MD", "Bethesda, MD"];

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const filteredCreatives = creatives.filter((creative) => {
    const matchesSearch = search === "" || creative.user.name.toLowerCase().includes(search.toLowerCase());
    const matchesLocation = location === "" || location === "All" || creative.location.includes(location);
    const matchesService = service === "" || service === "All" || creative.services.includes(service);
    return matchesSearch && matchesLocation && matchesService;
  });

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh" }} className="py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Find & Book Creatives</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>
            Discover top photographers and videographers in the DMV
          </p>
        </div>

        {/* Search & Filters */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {/* Search */}
          <div>
            <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
              Search by Name
            </label>
            <div className="relative">
              <Search size={18} style={{ color: "var(--text-muted)" }} className="absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search creatives..."
                className="input pl-10 w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Location Filter */}
          <div>
            <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
              Location
            </label>
            <select
              className="input w-full"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Service Filter */}
          <div>
            <label style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }} className="block font-semibold mb-2">
              Service Type
            </label>
            <select
              className="input w-full"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {services.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>

          {/* Results Count */}
          <div className="flex items-end">
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                borderRadius: "8px",
                padding: "12px 16px",
                width: "100%",
              }}
            >
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                <span style={{ color: "var(--purple-primary)", fontWeight: "bold" }}>
                  {filteredCreatives.length}
                </span>{" "}
                results found
              </p>
            </div>
          </div>
        </div>

        {/* Creatives Grid */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "var(--text-muted)" }}>Loading creatives...</p>
          </div>
        ) : filteredCreatives.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "var(--text-muted)" }}>No creatives found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {filteredCreatives.map((creative) => (
              <div key={creative.id} className="card group hover:scale-105 transition-transform">
                {/* Header with Favorite */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{creative.user.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin size={16} style={{ color: "var(--purple-primary)" }} />
                      <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                        {creative.location}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFavorite(creative.id)}
                    className="p-2 hover:bg-opacity-20 rounded-lg transition"
                  >
                    <Heart
                      size={20}
                      fill={favorites.includes(creative.id) ? "var(--purple-primary)" : "none"}
                      style={{
                        color: favorites.includes(creative.id) ? "var(--purple-primary)" : "var(--text-muted)",
                      }}
                    />
                  </button>
                </div>

                {/* Bio */}
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "1rem" }}>
                  {creative.bio}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < Math.floor(creative.rating) ? "var(--purple-primary)" : "var(--border-color)"}
                        style={{
                          color: i < Math.floor(creative.rating) ? "var(--purple-primary)" : "var(--border-color)",
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    {creative.rating} ({creative.reviewCount} reviews)
                  </span>
                </div>

                {/* Services */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {creative.services.slice(0, 3).map((svc) => (
                    <span
                      key={svc}
                      style={{
                        background: "rgba(168, 85, 247, 0.1)",
                        color: "var(--purple-light)",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        fontSize: "0.85rem",
                      }}
                    >
                      {svc}
                    </span>
                  ))}
                </div>

                {/* Rate & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Starting at</p>
                    <p className="text-2xl font-bold" style={{ color: "var(--purple-primary)" }}>
                      ${creative.hourlyRate}
                      <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>/hr</span>
                    </p>
                  </div>
                  <Link
                    to={`/creative/${creative.id}`}
                    className="btn-primary"
                  >
                    View Profile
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
