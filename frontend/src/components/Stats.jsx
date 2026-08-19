// Small stat strip fetched live from GET /api/stats. `projects` is always
// counted from the real Projects collection; `clients` and `yearsExperience`
// come from the About singleton (edited in Admin → About).
const Stats = ({ stats }) => {
  if (!stats) return null;

  const items = [
    { label: "Years experience", value: stats.yearsExperience },
    { label: "Projects completed", value: stats.projects },
    { label: "Clients served", value: stats.clients },
  ];

  return (
    <section className="section-rule max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-3 gap-6 sm:gap-10">
        {items.map((item) => (
          <div key={item.label} className="text-center sm:text-left">
            <p className="font-display text-4xl sm:text-5xl text-amber">
              {item.value}
              <span className="text-teal">+</span>
            </p>
            <p className="mt-2 font-mono text-[11px] sm:text-xs uppercase tracking-wide text-slate">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
