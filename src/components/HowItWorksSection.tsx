import { BookOpen, CheckSquare, DollarSign, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: BookOpen,
    title: "Learn Easily",
    description: "Learn how to do tasks with our quick online courses or free hands-on training",
  },
  {
    icon: CheckSquare,
    title: "Complete Tasks",
    description: "Work on tasks from projects you've unlocked",
  },
  {
    icon: DollarSign,
    title: "Get Paid Weekly",
    description: "Get paid fast via PayPal or AirTM based on your quality & number of tasks completed",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="container mx-auto px-6 text-center">
        <p className="text-primary uppercase tracking-[0.25em] text-sm font-semibold mb-4">
          How It Works
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
          Do tasks, get paid. It's that simple
        </h2>
        <p className="text-muted-foreground text-lg mb-16 max-w-2xl mx-auto">
          From labeling images to transcribing audio, earn money completing simple tasks.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <div key={step.title} className="relative flex flex-col items-center">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                <step.icon className="w-9 h-9 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                {step.description}
              </p>
              {idx < steps.length - 1 && (
                <ArrowDown className="w-6 h-6 text-primary mt-6 md:hidden" />
              )}
            </div>
          ))}
        </div>

        <Button size="lg" className="mt-14 text-lg px-10 py-6 rounded-full font-semibold shadow-lg shadow-primary/25">
          Start earning today
        </Button>
      </div>
    </section>
  );
};

export default HowItWorksSection;
