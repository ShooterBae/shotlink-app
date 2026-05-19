import { Link } from "react-router-dom";
import { Camera, MapPin, Calendar, Users, Star, Zap, CheckCircle } from "lucide-react";

const DC_SKYLINE_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663671555480/4nns4kpASAqQ89gqzGzWL8/dc-skyline-hero-HaxKb5q4W5NLTdSMHE5DBy.webp";
const PHOTOGRAPHER_GROUP = "https://d2xsxph8kpxj0f.cloudfront.net/310519663671555480/4nns4kpASAqQ89gqzGzWL8/photographer-group-n3aoY5mUTVteAS9E36xLei.webp";

export default function Landing() {
  return (
    <div style={{ background: "var(--bg-dark)" }}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('${DC_SKYLINE_HERO}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="container relative z-10 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              {/* Branding */}
              <div className="mb-8">
                <h1 className="text-6xl md:text-7xl font-bold mb-4">
                  <span className="text-gradient">ShotLink</span>
                </h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.25rem" }} className="font-semibold">
                  by Big Hazzard
                </p>
              </div>

              {/* Tagline */}
              <p style={{ fontSize: "1.5rem", color: "var(--text-secondary)" }} className="mb-4 font-light">
                The Uber for Photographers & Videographers
              </p>

              {/* Description */}
              <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }} className="mb-8 max-w-lg leading-relaxed">
                Book top creatives near you. Get quality work done right. Build your portfolio. Earn more.
              </p>

              {/* Features */}
              <div className="space-y-4 mb-12">
                {[
                  { icon: <Users size={20} />, text: "Book Top Creatives" },
                  { icon: <Zap size={20} />, text: "Fast & Easy Booking" },
                  { icon: <Star size={20} />, text: "Trusted Community" },
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span style={{ color: "var(--purple-primary)" }}>{feature.icon}</span>
                    <span style={{ color: "var(--text-secondary)" }}>{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex gap-4 flex-wrap">
                <Link to="/signup?role=client" className="btn-primary">
                  Get Started
                </Link>
                <Link to="/discovery" className="btn-outline">
                  Browse Creatives
                </Link>
              </div>

              {/* Tagline */}
              <p style={{ color: "var(--purple-light)", marginTop: "2rem", fontSize: "0.9rem" }} className="uppercase tracking-widest">
                ✦ CAPTURE. CONNECT. GET PAID. ✦
              </p>
            </div>

            {/* Right Side - Empty for image balance */}
            <div className="hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section style={{ background: "var(--bg-darker)" }} className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose ShotLink?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users size={40} />,
                title: "Book Top Creatives",
                desc: "Find trusted photographers & videographers in the DMV with verified reviews.",
              },
              {
                icon: <Zap size={40} />,
                title: "Fast & Easy",
                desc: "Book in minutes. Get quality work done right. Simple messaging & payments.",
              },
              {
                icon: <Star size={40} />,
                title: "Trusted Community",
                desc: "Verified creatives. Real reviews. Real results. Built for our community.",
              },
            ].map((feature, i) => (
              <div key={i} className="card text-center">
                <div className="flex justify-center mb-4" style={{ color: "var(--purple-primary)" }}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p style={{ color: "var(--text-secondary)" }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: "1", title: "Choose Service", icon: <Camera size={32} /> },
              { num: "2", title: "Set Location", icon: <MapPin size={32} /> },
              { num: "3", title: "Pick a Date", icon: <Calendar size={32} /> },
              { num: "4", title: "Book & Pay", icon: <Zap size={32} /> },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div
                  style={{
                    background: "var(--gradient-purple)",
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    margin: "0 auto 1rem",
                    color: "white",
                  }}
                >
                  {step.num}
                </div>
                <div style={{ color: "var(--purple-primary)" }} className="flex justify-center mb-2">
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg">{step.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section style={{ background: "var(--bg-card)" }} className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: "🔒", title: "Secure Payments", desc: "Powered by Stripe" },
              { icon: "✓", title: "Verified Creatives", desc: "Quality talent only" },
              { icon: "📍", title: "DMV Focused", desc: "Built for our community" },
              { icon: "🎧", title: "24/7 Support", desc: "We've got your back" },
            ].map((badge, i) => (
              <div key={i} className="text-center">
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{badge.icon}</div>
                <h4 className="font-bold mb-1">{badge.title}</h4>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          background: "var(--gradient-purple)",
          backgroundSize: "400% 400%",
        }}
        className="py-20"
      >
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Get Started?</h2>
          <p style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "1.1rem" }} className="mb-8 max-w-2xl mx-auto">
            Join thousands of creatives and clients on ShotLink. Whether you're looking to book top talent or grow your creative business, we've got you covered.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/signup?role=creative"
              style={{
                background: "white",
                color: "#a855f7",
              }}
              className="btn-primary"
            >
              I'm a Creative
            </Link>
            <Link
              to="/signup?role=client"
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                borderColor: "white",
                border: "2px solid white",
                color: "white",
              }}
              className="btn-outline"
            >
              I'm Looking to Book
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "var(--bg-darker)", borderTop: "1px solid var(--border-color)" }} className="py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">ShotLink</h4>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>The Uber for photographers and videographers in the DMV.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Creatives</h4>
              <ul style={{ color: "var(--text-muted)", fontSize: "0.9rem" }} className="space-y-2">
                <li><Link to="/signup?role=creative" className="hover:text-purple-400">Get Started</Link></li>
                <li><a href="#" className="hover:text-purple-400">Pricing</a></li>
                <li><a href="#" className="hover:text-purple-400">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Clients</h4>
              <ul style={{ color: "var(--text-muted)", fontSize: "0.9rem" }} className="space-y-2">
                <li><Link to="/discovery" className="hover:text-purple-400">Browse</Link></li>
                <li><a href="#" className="hover:text-purple-400">How It Works</a></li>
                <li><a href="#" className="hover:text-purple-400">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul style={{ color: "var(--text-muted)", fontSize: "0.9rem" }} className="space-y-2">
                <li><a href="#" className="hover:text-purple-400">About</a></li>
                <li><a href="#" className="hover:text-purple-400">Contact</a></li>
                <li><a href="#" className="hover:text-purple-400">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "2rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
            <p>© 2026 ShotLink by Big Hazzard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
