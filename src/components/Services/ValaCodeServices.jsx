import React from "react";
import "./ValaCodeServices.css";

const TALLY_FORM_URL = "https://tally.so/r/2jNqRj";

const ValaCodeServices = () => {
  const packages = [
    {
      tier: "Tier 1 • Fast Turnaround",
      title: "Website, SEO & AI-Search Audit",
      price: "$350 – $500",
      timeline: "3–5 Day Turnaround",
      description:
        "Ideal for local businesses, nonprofits, and founders whose websites aren’t bringing in traffic or showing up in Google and AI search (ChatGPT/Perplexity).",
      features: [
        "Technical SEO, mobile responsiveness & speed audit",
        "AI-Search (GEO) discoverability checklist",
        "Prioritized step-by-step remediation roadmap",
        "100% of audit fee credited toward a full rebuild",
      ],
      ctaText: "Book an Audit",
      featured: false,
    },
    {
      tier: "Tier 2 • Most Popular",
      title: "Custom Website & Lead-Engine Build",
      price: "$1,250 – $2,400",
      timeline: "2–3 Week Turnaround",
      description:
        "Complete, custom-coded responsive websites built for speed, conversion, and modern search visibility—without bloated monthly agency retainers.",
      features: [
        "Custom mobile-first responsive website (up to 5 pages)",
        "Built-in on-page SEO & AI-search optimization",
        "Friction-free lead capture, booking, or registration flows",
        "30 days of post-launch technical support",
      ],
      ctaText: "Start Your Build",
      featured: true,
    },
    {
      tier: "Tier 3 • Specialized Engineering",
      title: "Custom Web Apps, AI & Safety Architecture",
      price: "Starting at $2,500+",
      timeline: "Custom Scoped",
      description:
        "Tailored full-stack web applications, private offline/local AI workflows, and child-safe UX & parental control architecture.",
      features: [
        "Custom full-stack web app or Python/local-AI workflow",
        "Role-based access controls & privacy guardrails",
        "Child-safe social & parental permission architecture",
        "Full documentation & deployment handoff",
      ],
      ctaText: "Request a Custom Quote",
      featured: false,
    },
  ];

  return (
    <section id="valacode" className="valacode-section">
      <div className="valacode-container">
        <div className="valacode-header">
          <div className="valacode-brand-mark">
            <svg
              className="valacode-logo-svg"
              width="58"
              height="58"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://w3.org"
              aria-hidden="true"
            >
              {/* Subtle outer diamond/shield frame */}
              <path
                d="M20 2L36 11V29L20 38L4 29V11L20 2Z"
                stroke="#ff007f"
                strokeWidth="1.5"
                fill="rgba(255, 0, 127, 0.08)"
              />
              {/* Crisp 'V' + code chevron motif */}
              <path
                d="M13 14L20 27L27 14"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="20" cy="12" r="2" fill="#ff007f" />
            </svg>

            <div className="valacode-wordmark-group">
              <span className="valacode-wordmark">ValaCode</span>
              <span className="valacode-wordmark-sub" aria-label="Agency">
                <span>A</span>
                <span>G</span>
                <span>E</span>
                <span>N</span>
                <span>C</span>
                <span>Y</span>
              </span>
            </div>
          </div>

          <h2>Work With Me</h2>
          <p className="valacode-subtitle">
            Clean full-stack engineering, AI-search visibility, and
            privacy-first web architecture.
          </p>
          <div className="valacode-proof-banner">
            <strong>Proven Impact:</strong> Engineered a full technical SEO
            &amp; AI-search audit that directly generated new in-person visitors
            discovering the organization via ChatGPT.
          </div>
        </div>

        <div className="valacode-grid">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`valacode-card ${pkg.featured ? "valacode-card--featured" : ""}`}
            >
              <span className="valacode-tier">{pkg.tier}</span>
              <h3>{pkg.title}</h3>
              <div className="valacode-price">{pkg.price}</div>
              <div className="valacode-timeline">{pkg.timeline}</div>
              <p className="valacode-desc">{pkg.description}</p>
              <ul className="valacode-features">
                {pkg.features.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <a
                href={TALLY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="valacode-btn"
              >
                {pkg.ctaText}
              </a>
            </div>
          ))}
        </div>

        <div className="valacode-addon">
          <p>
            <strong>
              Optional Monthly Care &amp; Optimization Plan ($75 – $150/mo):
            </strong>{" "}
            Routine security updates, uptime monitoring, minor content edits,
            and monthly SEO/AI-search health checks.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ValaCodeServices;
