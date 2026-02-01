import { Link } from "wouter";
import { ArrowRight, BarChart3, Target, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 lg:py-48 overflow-hidden">
        <div className="container max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-6 text-sm font-medium tracking-widest text-primary uppercase"
            >
              Strategic Creative Leadership
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] mb-8 text-foreground"
            >
              Stop Making Noise.<br />Start Making Strategy.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed font-light"
            >
              Most companies produce content that is busy, expensive, and strategically empty. We fix the system behind the marketing.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link 
                href="/problem" 
                className="inline-flex h-12 items-center justify-center rounded-sm bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                Understand the Problem
              </Link>
              <Link 
                href="/work" 
                className="inline-flex h-12 items-center justify-center rounded-sm border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                View Our Work
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/20 -z-10 hidden lg:block mask-image-fade" />
      </section>

      {/* Value Prop Section */}
      <section className="py-24 bg-white border-y border-border/50">
        <div className="container max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 p-6 rounded-lg hover:bg-secondary/20 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Strategic Alignment</h3>
              <p className="text-muted-foreground leading-relaxed">
                We align your creative output directly with business goals, stopping the cycle of "random acts of marketing."
              </p>
            </div>
            
            <div className="space-y-4 p-6 rounded-lg hover:bg-secondary/20 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Clear Positioning</h3>
              <p className="text-muted-foreground leading-relaxed">
                Clarify exactly who you are and why you matter, cutting through the noise of generic competitor messaging.
              </p>
            </div>
            
            <div className="space-y-4 p-6 rounded-lg hover:bg-secondary/20 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Systemic Efficiency</h3>
              <p className="text-muted-foreground leading-relaxed">
                Build a marketing engine that is sustainable, scalable, and doesn't rely on constant heroic effort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal CTA */}
      <section className="py-24 bg-secondary/30">
        <div className="container max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">
            Is your marketing busy, or is it effective?
          </h2>
          <Link href="/problem" className="inline-flex items-center text-primary font-medium hover:underline text-lg">
            See the symptoms of the hidden problem <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
