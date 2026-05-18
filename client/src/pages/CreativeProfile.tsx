import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Star, Camera, MessageCircle } from "lucide-react";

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

export default function CreativeProfile() {
  const { id } = useParams<{ id: string }>();
  const [creative, setCreative] = useState<Creative | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchCreative = async () => {
      try {
        const res = await fetch(`/api/creatives/${id}`);
        const data = await res.json();
        setCreative(data);
      } catch (error) {
        console.error("Failed to fetch creative:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCreative();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (!creative) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600">Creative not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card">
          {/* Header */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Profile Image */}
            <div>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center overflow-hidden">
                {creative.profileImage ? (
                  <img
                    src={creative.profileImage}
                    alt={creative.user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Camera size={64} className="text-gray-400" />
                )}
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold mb-2">{creative.user.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  <Star size={20} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xl font-bold">{creative.rating.toFixed(1)}</span>
                </div>
                <span className="text-gray-600">({creative.reviewCount} reviews)</span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin size={20} />
                <span>{creative.location}</span>
              </div>

              {/* Services */}
              <div className="flex gap-2 mb-6">
                {creative.services.map((svc) => (
                  <span
                    key={svc}
                    className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold"
                  >
                    {svc}
                  </span>
                ))}
              </div>

              {/* Rate */}
              <div className="mb-6">
                <p className="text-gray-600 text-sm mb-2">Hourly Rate</p>
                <p className="text-3xl font-bold text-purple-600">${creative.hourlyRate}/hr</p>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4">
                <Link to={`/booking/${creative.userId}`} className="btn-primary">
                  Book Now
                </Link>
                <button className="btn-secondary flex items-center gap-2">
                  <MessageCircle size={20} />
                  Message
                </button>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">{creative.bio}</p>
          </div>

          {/* Portfolio */}
          <div className="border-t border-gray-200 pt-8 mt-8">
            <h2 className="text-2xl font-bold mb-4">Portfolio</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-gray-200 rounded-lg h-48 flex items-center justify-center">
                  <Camera size={48} className="text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
