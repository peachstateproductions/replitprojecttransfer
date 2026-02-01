import { Link } from "wouter";
import { ArrowRight, Layers, Lightbulb, PenTool } from "lucide-react";
import { motion } from "framer-motion";

export default function Solution() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-widest text-primary uppercase mb-6 block">
              The Solution
            </span>
            <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] mb-8">
              Strategic Creative Leadership
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
              The missing layer between your business objectives and your creative execution. 
              We don't just make things. We make things that work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* Three Pillars */}
      <section className="py-20 md:py-28 bg-tonal">
        <div className="container max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-10 bg-background border border-border rounded-sm"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-sm flex items-center justify-center text-primary mb-8">
                <Layers className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">Step 01</span>
              <h3 className="text-2xl font-serif mb-4">The Strategic Layer</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Before a single pixel is drawn, we define the "Why." We analyze market position, 
                customer psychology, and business goals to create a governing thesis.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-10 bg-primary text-primary-foreground rounded-sm"
            >
              <div className="w-14 h-14 bg-primary-foreground/10 rounded-sm flex items-center justify-center text-primary-foreground mb-8">
                <Lightbulb className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-primary-foreground/80 uppercase tracking-wider mb-4 block">Step 02</span>
              <h3 className="text-2xl font-serif mb-4">Concept Development</h3>
              <p className="text-primary-foreground/90 leading-relaxed text-lg">
                We translate the thesis into creative concepts. This isn't just "ideas" — it's a 
                systematic approach to messaging that scales across channels.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-10 bg-background border border-border rounded-sm"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-sm flex items-center justify-center text-primary mb-8">
                <PenTool className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">Step 03</span>
              <h3 className="text-2xl font-serif mb-4">Directed Execution</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                We oversee production to ensure fidelity. Writers and designers are given clear 
                boundaries and direction, making them 10x more effective.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* Key Insight Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-5xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                alt="Minimalist architectural forms representing structure and clarity" 
                className="rounded-sm shadow-lg w-full object-cover aspect-square"
              />
            </div>
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif">Structure Creates Freedom</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Paradoxically, strict strategic constraints allow for better creativity. 
                When your team knows exactly <em>who</em> they are talking to and <em>what</em> they need to say, 
                they can focus on saying it beautifully.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                No more endless revision loops. No more "I'll know it when I see it." 
                Just clear direction that empowers execution.
              </p>
              <Link 
                href="/comparison" 
                className="inline-flex items-center text-primary font-semibold hover:underline text-lg pt-4"
                data-testid="link-see-difference"
              >
                See the difference in results <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-primary-foreground mb-8">
            Ready to build a marketing system that actually works?
          </h2>
          <Link 
            href="/contact" 
            className="inline-flex h-14 items-center justify-center rounded-sm bg-primary-foreground px-10 text-base font-semibold text-primary shadow transition-colors hover:bg-primary-foreground/90"
            data-testid="link-start-conversation"
          >
            Start a Conversation <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
