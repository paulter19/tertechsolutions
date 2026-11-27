const reasons = [
  {
    n: "01",
    title: "Built around the work.",
    body: "The product starts from your workflow and your data. Off-the-shelf tools are the fallback, not the plan.",
  },
  {
    n: "02",
    title: "A stack that fits the job.",
    body: "Web, mobile, and the systems behind them. You get the architecture the product needs, then a codebase you can keep growing.",
    stack: ["React", "Next.js", "React Native", "Node.js", "Firebase", "Supabase"],
  },
  {
    n: "03",
    title: "Someone you can actually reach.",
    body: "You work directly with the person building it. Clear updates, no account-manager layer, and support after launch.",
  },
];

export default function WhyTerTech() {
  return (
    <section id="why" className="tt-section">
      <div className="tt-blob tt-blob-1" style={{ opacity: 0.55 }} />
      <div className="tt-wrap tt-why">
        <div>
          <p className="tt-kicker">Why TerTech</p>
          <h2 className="tt-h2">Software that stays close to the business.</h2>
        </div>

        <div>
          {reasons.map((reason) => (
            <article key={reason.n} className="tt-why-row">
              <div className="tt-num">{reason.n}</div>
              <div>
                <strong>{reason.title}</strong>
                <p>{reason.body}</p>
                {reason.stack && (
                  <div className="tt-stack">
                    {reason.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
