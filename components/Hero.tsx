import Starfield from "@/components/Starfield";

export default function Hero() {
  return (
    <section className="tt-hero">
      <div className="tt-aurora tt-aurora-a" />
      <div className="tt-aurora tt-aurora-b" />
      <Starfield className="tt-stars" />

      <div className="tt-hero-layout">
        <div className="tt-hero-copy">
          <p className="tt-kicker tt-fade tt-d1">TerTech Solutions</p>
          <h1 className="tt-fade tt-d2">
            Custom websites
            <br />
            and <em>mobile apps.</em>
          </h1>
          <p className="tt-hero-sub tt-fade tt-d3">
            Portals, dashboards, and custom software built around the way your
            team already works.
          </p>
          <div className="tt-hero-actions tt-fade tt-d4">
            <a href="#contact" className="tt-btn tt-btn-primary">
              Book Consultation
            </a>
            <a href="#projects" className="tt-btn tt-btn-ghost">
              See the work
            </a>
          </div>
          <ul className="tt-caps tt-fade tt-d4">
            <li>Web</li>
            <li>Mobile</li>
            <li>Portals</li>
            <li>Automation</li>
          </ul>
        </div>

        <div className="tt-scope" aria-hidden="true">
          <div className="tt-scope-glow" />
          <div className="tt-sweep" />
          <div className="tt-cross" />
          <div className="tt-ring tt-ring-a" />
          <div className="tt-ring tt-ring-b" />
          <div className="tt-ring tt-ring-c" />
          <div className="tt-bracket tt-bracket-tl" />
          <div className="tt-bracket tt-bracket-tr" />
          <div className="tt-bracket tt-bracket-bl" />
          <div className="tt-bracket tt-bracket-br" />
          <div className="tt-sat">
            <span />
          </div>
          <div className="tt-pin" style={{ top: "12%", left: "8%" }}>
            <i /> Web
          </div>
          <div className="tt-pin" style={{ top: "58%", right: "0%", animationDelay: "0.6s" }}>
            <i /> Apps
          </div>
          <div className="tt-pin" style={{ bottom: "14%", left: "14%", animationDelay: "1.1s" }}>
            <i /> Systems
          </div>
        </div>
      </div>
    </section>
  );
}
