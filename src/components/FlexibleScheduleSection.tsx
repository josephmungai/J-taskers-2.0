import { Globe, Clock, Laptop } from "lucide-react";

const perks = [
  { icon: Globe, title: "Work From Anywhere", description: "No commute needed. Work from the comfort of your home." },
  { icon: Clock, title: "Flexible Hours", description: "Set your own schedule and work when it suits you best." },
  { icon: Laptop, title: "All You Need is a Computer", description: "A computer and internet connection is all it takes to get started." },
];

const FlexibleScheduleSection = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-6 text-center">
        <p className="text-primary uppercase tracking-[0.25em] text-sm font-semibold mb-4">
          Flexible Schedule
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
          Work from anywhere, anytime.
        </h2>
        <p className="text-muted-foreground text-lg mb-14 max-w-xl mx-auto">
          Enjoy the safety & flexibility of working remotely.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
          {perks.map((perk) => (
            <div key={perk.title} className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <perk.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{perk.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{perk.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlexibleScheduleSection;
