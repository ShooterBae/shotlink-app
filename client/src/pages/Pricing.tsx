import { Link } from "react-router-dom";
import { CheckCircle, Crown, Zap } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Standard",
      price: 50,
      icon: <Zap size={32} />,
      description: "Perfect for getting started",
      features: [
        "Profile Listing",
        "Access to Regular Gigs",
        "Messaging",
        "Portfolio & Gallery",
        "Reviews & Ratings",
        "Booking Management",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Premium",
      price: 100,
      icon: <Crown size={32} />,
      description: "For serious creatives",
      features: [
        "Everything in Standard",
        "Priority Search Placement",
        "Access to High-Paying Gigs",
        "Premium Badge",
        "Lower Commission",
        "Featured Profile Boosts",
        "Advanced Analytics",
      ],
      cta: "Go Premium",
      highlighted: true,
    },
  ];

  return (
    <div style={{ background: "var(--bg-dark)" }} className="min-h-screen py-20">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            Choose Your Plan
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.25rem" }}>
            More access. More opportunities. More income.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`card relative ${plan.highlighted ? "md:scale-105" : ""}`}
              style={{
                border: plan.highlighted ? "2px solid var(--purple-primary)" : "1px solid var(--border-color)",
                background: plan.highlighted ? "linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(124, 58, 237, 0.05) 100%)" : "var(--bg-card)",
              }}
            >
              {/* Badge */}
              {plan.highlighted && (
                <div
                  style={{
                    background: "var(--gradient-purple)",
                    position: "absolute",
                    top: "-12px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    padding: "4px 16px",
                    borderRadius: "20px",
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                    color: "white",
                  }}
                >
                  MOST POPULAR
                </div>
              )}

              {/* Icon */}
              <div style={{ color: "var(--purple-primary)" }} className="mb-4">
                {plan.icon}
              </div>

              {/* Plan Name */}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span style={{ color: "var(--text-muted)" }}>/month</span>
              </div>

              {/* CTA */}
              <Link
                to="/signup"
                className={`w-full py-3 rounded-lg font-bold text-center mb-8 transition-all ${
                  plan.highlighted
                    ? "btn-primary"
                    : "btn-secondary"
                }`}
              >
                {plan.cta}
              </Link>

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <CheckCircle
                      size={20}
                      style={{ color: "var(--purple-primary)", flexShrink: 0, marginTop: "2px" }}
                    />
                    <span style={{ color: "var(--text-secondary)" }}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "Can I change my plan anytime?",
                a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards (Visa, Mastercard, American Express) and process payments securely through Stripe.",
              },
              {
                q: "Is there a cancellation fee?",
                a: "No cancellation fees. You can cancel your subscription anytime. Your access continues until the end of your billing period.",
              },
              {
                q: "What's the difference between Standard and Premium?",
                a: "Premium members get priority placement in search results, access to higher-paying gigs, a premium badge, lower commission rates, and advanced analytics.",
              },
            ].map((item, i) => (
              <div key={i} className="card">
                <h4 className="font-bold mb-2">{item.q}</h4>
                <p style={{ color: "var(--text-secondary)" }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            background: "var(--gradient-purple)",
            marginTop: "4rem",
          }}
          className="rounded-lg p-12 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Ready to grow your creative business?</h3>
          <p style={{ color: "rgba(255, 255, 255, 0.9)", marginBottom: "2rem" }}>
            Join ShotLink today and start booking high-paying gigs in the DMV.
          </p>
          <Link
            to="/signup?role=creative"
            style={{
              background: "white",
              color: "#a855f7",
            }}
            className="btn-primary inline-block"
          >
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  );
}
