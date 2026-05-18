import { Link } from "react-router-dom";
import { Camera, MapPin, Calendar, Users, Star, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Welcome to <span className="text-purple-200">ShotLink</span>
              </h1>
              <p className="text-xl text-purple-100 mb-4">
                The Uber for Photographers & Videographers
              </p>
              <p className="text-lg text-purple-200 mb-8">
                Book top creatives near you. Get quality work done right. Build your portfolio. Earn more.
              </p>
              <div className="flex gap-4">
                <Link to="/signup" className="btn-primary bg-white text-purple-600 hover:bg-purple-50">
                  Get Started
                </Link>
                <Link to="/discovery" className="btn-outline border-white text-white hover:bg-purple-800">
                  Browse Creatives
                </Link>
              </div>
            </div>
            <div className="bg-purple-500/30 rounded-lg h-96 flex items-center justify-center">
              <Camera size={120} className="text-purple-200" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose ShotLink?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users size={40} className="text-purple-600" />,
                title: "Book Top Creatives",
                desc: "Find trusted photographers & videographers near you with verified reviews.",
              },
              {
                icon: <Zap size={40} className="text-purple-600" />,
                title: "Fast & Easy",
                desc: "Book in minutes. Get quality work done right. Simple messaging & payments.",
              },
              {
                icon: <Star size={40} className="text-purple-600" />,
                title: "Trusted Community",
                desc: "Verified creatives. Real reviews. Real results. Built for our community.",
              },
            ].map((feature, i) => (
              <div key={i} className="card text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: "1", title: "Choose Service", icon: <Camera size={32} /> },
              { num: "2", title: "Find Creatives", icon: <MapPin size={32} /> },
              { num: "3", title: "Pick a Date", icon: <Calendar size={32} /> },
              { num: "4", title: "Book & Pay", icon: <Zap size={32} /> },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="bg-purple-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <div className="text-purple-600 flex justify-center mb-2">{step.icon}</div>
                <h3 className="font-bold text-lg">{step.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Join thousands of creatives and clients on ShotLink today.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signup?role=creative" className="btn-primary bg-white text-purple-600 hover:bg-purple-50">
              I'm a Creative
            </Link>
            <Link to="/signup?role=client" className="btn-primary bg-purple-700 hover:bg-purple-800">
              I'm Looking to Book
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
