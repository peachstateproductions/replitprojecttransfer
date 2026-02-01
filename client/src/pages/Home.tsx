import { Link } from "wouter";
import { ArrowRight, BarChart3, Target, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-28 md:py-40 lg:py-52 overflow-hidden">
        <div className="container max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-6 text-sm font-semibold tracking-widest text-primary uppercase"
            >
              Strategic Creative Leadership
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.05] mb-8 text-foreground"
            >
              Stop Making Noise.<br />
              <span className="text-primary">Start Making Strategy.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed"
            >
              Most companies produce content that is busy, expensive, and strategically empty. 
              We fix the system behind the marketing.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link 
                href="/problem" 
                className="inline-flex h-14 items-center justify-center rounded-sm bg-primary px-10 text-base font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/90"
                data-testid="link-understand-problem"
              >
                Understand the Problem
              </Link>
              <Link 
                href="/work" 
                className="inline-flex h-14 items-center justify-center rounded-sm border border-primary/30 bg-background px-10 text-base font-medium text-primary shadow-sm transition-colors hover:bg-accent"
                data-testid="link-view-work"
              >
                View Our Work
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-tonal -z-10 hidden lg:block" />
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* Value Prop Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 max-w-3xl">
              The Difference Between Busy and Effective
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Strategy isn't a document. It's an operating system for your entire marketing function.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 p-8 rounded-sm bg-tonal"
            >
              <div className="w-14 h-14 rounded-sm bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif">Strategic Alignment</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                We align your creative output directly with business goals, stopping the cycle of "random acts of marketing."
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4 p-8 rounded-sm bg-tonal"
            >
              <div className="w-14 h-14 rounded-sm bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif">Clear Positioning</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Clarify exactly who you are and why you matter, cutting through the noise of generic competitor messaging.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-4 p-8 rounded-sm bg-tonal"
            >
              <div className="w-14 h-14 rounded-sm bg-primary/10 flex items-center justify-center text-primary mb-6">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif">Systemic Efficiency</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Build a marketing engine that is sustainable, scalable, and doesn't rely on constant heroic effort.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full-width CTA Section */}
      <section className="py-24 md:py-32 bg-primary">
        <div className="container max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground mb-8">
            Is your marketing busy, or is it effective?
          </h2>
          <Link 
            href="/problem" 
            className="inline-flex items-center text-primary-foreground font-semibold hover:underline text-xl"
            data-testid="link-see-symptoms"
          >
            See the symptoms of the hidden problem <ArrowRight className="ml-3 w-6 h-6" />
          </Link>
        </div>
      </section>

      {/* Credibility Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-8">
              Built on Patterns, Not Guesswork
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              After working with B2B startups, enterprise teams, and founder-led companies, 
              we've seen what separates marketing that grows revenue from marketing that just fills space. 
              The difference is never about working harder.
            </p>
            <Link 
              href="/process" 
              className="inline-flex h-14 items-center justify-center rounded-sm border border-primary/30 bg-background px-10 text-base font-medium text-primary shadow-sm transition-colors hover:bg-accent"
              data-testid="link-how-we-work"
            >
              How We Work <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
