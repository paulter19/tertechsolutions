export default function Services() {
  return (
    <section id="services" className="tt-section">
      <div className="tt-wrap">
        <div className="tt-section-head">
          <div>
            <p className="tt-kicker">What we build</p>
            <h2 className="tt-h2">Four lanes. One studio.</h2>
          </div>
          <p className="tt-lead">
            From the public site to the tools behind it, each build is scoped to the work your team actually does.
          </p>
        </div>

        <div className="tt-bento">
          <a href="#contact" className="tt-card tt-card-feat">
            <span className="tt-card-index">01 — Systems</span>
            <h3>Custom Software</h3>
            <p>
              Dashboards, CRMs, portals, and internal tools built around the way your team already works.
            </p>
            <div className="tt-term" aria-hidden="true">
              <div className="tt-term-bar">
                <i />
                <i />
                <i />
                scope.log
              </div>
              <pre>
                <b>product</b>   portals, crm, tools{"\n"}
                <b>stack</b>      react · node{"\n"}
                <b>status</b>     in motion
              </pre>
            </div>
          </a>

          <a href="#contact" className="tt-card">
            <span className="tt-card-index">02 — Web</span>
            <h3>Business Websites</h3>
            <p>Fast, SEO-ready sites designed to turn visitors into customers.</p>
            <div className="tt-spark" aria-hidden="true">
              <svg viewBox="0 0 320 90" preserveAspectRatio="none">
                <path
                  d="M0 70 C 40 68, 50 40, 80 46 S 130 20, 160 28 210 62, 240 34 290 12, 320 18"
                  fill="none"
                  stroke="#8eb6ff"
                  strokeWidth="2.5"
                />
                <path
                  d="M0 70 C 40 68, 50 40, 80 46 S 130 20, 160 28 210 62, 240 34 290 12, 320 18 V 90 H 0 Z"
                  fill="rgba(90,155,255,0.18)"
                />
              </svg>
            </div>
          </a>

          <a href="#contact" className="tt-card">
            <span className="tt-card-index">03 — Mobile</span>
            <h3>Mobile Apps</h3>
            <p>iOS and Android apps built with React Native, from first screen to store release.</p>
            <div className="tt-device" aria-hidden="true">
              <u />
              <span />
              <em />
              <em />
            </div>
          </a>

          <a href="#contact" className="tt-card tt-card-wide">
            <div>
              <span className="tt-card-index">04 — Automation</span>
              <h3>AI Automation</h3>
              <p>Workflows and integrations that take repetitive work off your plate.</p>
            </div>
            <div className="tt-pills" aria-hidden="true">
              <span>CRM</span>
              <span>Inbox</span>
              <span>Payments</span>
              <span>Calendar</span>
              <span>Docs</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
