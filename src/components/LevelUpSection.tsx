import { TrendingUp } from "lucide-react";

const tiers = [
  { label: "Basic Tasks", difficulty: 1, pay: 1 },
  { label: "Intermediate Tasks", difficulty: 2, pay: 2 },
  { label: "Advanced Tasks", difficulty: 3, pay: 3 },
];

const LevelUpSection = () => {
  return (
    <section id="level-up" className="bg-secondary py-20 md:py-28">
      <div className="container mx-auto px-6 text-center">
        <p className="text-primary uppercase tracking-[0.25em] text-sm font-semibold mb-4">
          Unlock Your Potential
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
          Level up, earn more.
        </h2>
        <p className="text-muted-foreground text-lg mb-14 max-w-xl mx-auto">
          Get trained on more difficult tasks that pay more.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.label}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-5">{tier.label}</h3>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Difficulty</span>
                <div className="flex gap-1">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-5 h-2 rounded-full ${i < tier.difficulty ? "bg-primary" : "bg-border"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Pay</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: tier.pay }).map((_, i) => (
                    <span key={i} className="text-primary font-bold text-base">$</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LevelUpSection;
