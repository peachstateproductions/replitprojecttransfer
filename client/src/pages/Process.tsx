import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Discovery & Audit",
      description: "We dive deep into your current materials, analytics, and team structure. We interview key stakeholders to identify the gap between business goals and marketing activity."
    },
    {
      num: "02",
      title: "Strategic Thesis",
      description: "We deliver a comprehensive document outlining your new positioning, core messaging pillars, and the strategic 'hook' that will differentiate you in the market."
    },
    {
      num: "03",
      title: "Creative Framework",
      description: "We build the visual and verbal systems needed to execute the strategy. This ensures consistency across all future campaigns and channels."
    },
    {
      num: "04",
      title: "Execution Oversight",
      description: "We don't disappear. We act as Fractional Creative Directors, guiding your internal team or freelancers to ensure every piece of content hits the strategic mark."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-20 md:py-28 bg-white">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">How We Work</span>
            <h1 className="text-4xl md:text-5xl font-serif font-medium leading-tight">
              A Disciplined Methodology
            </h1>
          </div>

          <div className="space-y-0 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active py-12">
                
                {/* Icon/Number */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-primary font-serif font-bold">
                  {step.num}
                </div>
                
                {/* Content */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-secondary/20 p-6 md:p-8 rounded border border-border/50">
                  <h3 className="font-serif text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
             <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-sm bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
              Apply for a Consultation <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
