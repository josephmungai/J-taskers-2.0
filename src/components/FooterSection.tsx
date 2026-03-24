import { Button } from "@/components/ui/button";

const FooterSection = () => {
  return (
    <>
      {/* CTA */}
      <section className="bg-surface-dark py-20 md:py-28">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-surface-dark-foreground mb-6">
            Ready to start earning?
          </h2>
          <p className="text-surface-dark-foreground/60 text-lg mb-10 max-w-lg mx-auto">
            Join 240,000+ taskers and start completing tasks from the comfort of your home.
          </p>
          <Button size="lg" className="text-lg px-10 py-6 rounded-full font-semibold shadow-lg shadow-primary/25">
            Start earning today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground py-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">J</span>
            </div>
            <span className="font-bold text-background text-lg">J taskers</span>
          </div>
          <p className="text-background/50 text-sm">
            © 2024 J taskers. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default FooterSection;
