import { Link } from "wouter";
import { ArrowRight, Check, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Comparison() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero */}
      <section className="py-24 md:py-32">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-sm font-semibold tracking-widest text-primary uppercase mb-6 block">
              Before vs After
            </span>
            <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] mb-8">
              The Impact of Strategy
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Two approaches. Two entirely different outcomes. 
              The difference isn't effort—it's architecture.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* Comparison Grid */}
      <section className="py-20 md:py-28 bg-tonal">
        <div className="container max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden">
            {/* The Old Way */}
            <div className="bg-background p-10 md:p-14 border-b lg:border-b-0 lg:border-r border-border">
              <h3 className="text-3xl font-serif mb-2 text-muted-foreground">Typical Approach</h3>
              <p className="text-sm uppercase tracking-wider text-muted-foreground mb-10">"Feeding the Beast"</p>
              
              <ul className="space-y-8">
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-foreground mb-2">Reactive Content</strong>
                    <p className="text-muted-foreground leading-relaxed">Posting because "we haven't posted in a while."</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-foreground mb-2">Generic Messaging</strong>
                    <p className="text-muted-foreground leading-relaxed">Using buzzwords like "innovative," "solutions," and "robust" that mean nothing.</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-foreground mb-2">Siloed Efforts</strong>
                    <p className="text-muted-foreground leading-relaxed">Ads don't match the landing page. Sales deck tells a different story.</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-foreground mb-2">Vanity Metrics</strong>
                    <p className="text-muted-foreground leading-relaxed">Celebrating "likes" while pipeline revenue stagnates.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* The New Way */}
            <div className="bg-primary p-10 md:p-14">
              <h3 className="text-3xl font-serif mb-2 text-primary-foreground">Strategic Approach</h3>
              <p className="text-sm uppercase tracking-wider text-primary-foreground/70 mb-10">"Revenue-Driven System"</p>
              
              <ul className="space-y-8">
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-primary-foreground/20 text-primary-foreground flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-primary-foreground mb-2">Intentional Campaigns</strong>
                    <p className="text-primary-foreground/80 leading-relaxed">Every piece of content maps to a specific buyer stage and objection.</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-primary-foreground/20 text-primary-foreground flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-primary-foreground mb-2">Sharp Positioning</strong>
                    <p className="text-primary-foreground/80 leading-relaxed">Courageous messaging that polarizes the market and attracts the right fit.</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-primary-foreground/20 text-primary-foreground flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-primary-foreground mb-2">Unified Narrative</strong>
                    <p className="text-primary-foreground/80 leading-relaxed">The brand speaks with one voice across every touchpoint.</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="w-8 h-8 rounded-sm bg-primary-foreground/20 text-primary-foreground flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-lg text-primary-foreground mb-2">Business Outcomes</strong>
                    <p className="text-primary-foreground/80 leading-relaxed">Marketing measured by qualified leads, velocity, and close rate.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* CTA */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-8">
            Ready to see what strategic looks like in practice?
          </h2>
          <Link 
            href="/work" 
            className="inline-flex h-14 items-center justify-center rounded-sm bg-primary px-10 text-base font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/90"
            data-testid="link-see-examples"
          >
            View Case Studies <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
