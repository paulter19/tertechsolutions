const steps = [
  {
    k: "STEP 01",
    title: "Discover",
    body: "Goals, users, and the systems already in play.",
  },
  {
    k: "STEP 02",
    title: "Design",
    body: "A clear flow and interface before a line of product code.",
  },
  {
    k: "STEP 03",
    title: "Develop",
    body: "Build, integrate, and keep the scope visible as it ships.",
  },
  {
    k: "STEP 04",
    title: "Launch",
    body: "Deploy, handoff, and stay available once it is live.",
  },
];

export default function Process() {
  return (
    <section id="process" className="tt-section tt-process">
      <div className="tt-wrap">
        <div className="tt-section-head">
          <div>
            <p className="tt-kicker">How we work</p>
            <h2 className="tt-h2">A path you can follow.</h2>
          </div>
          <p className="tt-lead">
            Before the build gets large, you can see the plan, the sequence, and what done looks like.
          </p>
        </div>

        <div className="tt-timeline">
          {steps.map((step, index) => (
            <article key={step.title} className="tt-step">
              <div className="tt-node">{index + 1}</div>
              <small>{step.k}</small>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
