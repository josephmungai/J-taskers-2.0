import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-hero-blob rounded-full blur-3xl opacity-40" />
      <div className="absolute top-10 -right-20 w-72 h-72 bg-hero-blob rounded-full blur-3xl opacity-30" />

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-foreground">
            Earn<br />
            While Doing Online<br />
            Tasks From Home
          </h1>
          <p className="mt-5 text-muted-foreground text-lg">
            We help businesses outsource small digital tasks. Join our community of 240,000+ taskers!
          </p>
        </div>
        <div>
          <Button size="lg" className="text-lg px-10 py-6 rounded-full font-semibold shadow-lg shadow-primary/25">
            Start earning today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
