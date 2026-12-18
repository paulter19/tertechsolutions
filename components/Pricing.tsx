import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$500",
    description: "For small businesses that need a professional web presence.",
    features: [
      "Custom responsive website",
      "Up to 5 pages",
      "Mobile optimized",
      "Contact form",
      "Basic SEO setup",
      "Deployment & hosting setup",
    ],
  },
  {
    name: "Custom",
    price: "Let's Talk",
    description: "For businesses that need custom software or more advanced functionality.",
    features: [
      "Custom web applications",
      "Database integration",
      "User authentication",
      "API integrations",
      "Cloud infrastructure",
      "Custom dashboards",
      "Scalable architecture",
      "Ongoing development available",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="tt-section" style={{ paddingTop: 40 }}>
      <div className="tt-wrap">
        <div className="tt-section-head">
          <div>
            <p className="tt-kicker">Pricing</p>
            <h2 className="tt-h2">Simple pricing. Clear starting points.</h2>
          </div>
          <p className="tt-lead">
            A website or custom software. The number follows the scope, not a template.
          </p>
        </div>

        <div className="tt-price-grid">
          {plans.map((plan) => (
            <article key={plan.name} className="tt-price">
              <h3>{plan.name}</h3>
              <p className="desc">{plan.description}</p>
              <div className="amount">
                {plan.price}
                {plan.price !== "Let's Talk" && <small>starting at</small>}
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`tt-btn ${plan.price === "Let's Talk" ? "tt-btn-ghost" : "tt-btn-primary"}`} style={{ marginTop: 24 }}>
                {plan.price === "Let's Talk" ? "Discuss your project" : "Get started"}
              </a>
            </article>
          ))}
        </div>

        <p className="tt-note">
          Every project is different. Final pricing depends on scope, functionality, integrations, and requirements.
        </p>
      </div>
    </section>
  );
}
