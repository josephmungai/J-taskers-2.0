const stats = [
  { value: "$15M", label: "Total Earnings" },
  { value: "240,000+", label: "Total Taskers" },
  { value: "90+", label: "Countries" },
];

const StatsSection = () => {
  return (
    <section className="bg-surface-dark py-20 md:py-28">
      <div className="container mx-auto px-6 text-center">
        <p className="text-primary uppercase tracking-[0.25em] text-sm font-semibold mb-4">
          Join a Global Community
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-surface-dark-foreground mb-4">
          Meet entrepreneurial taskers like you.
        </h2>
        <p className="text-surface-dark-foreground/60 text-lg mb-14">
          Join a community of 240,000+ taskers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</p>
              <p className="mt-2 text-surface-dark-foreground/70 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
