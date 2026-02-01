import { Link } from "wouter";
import { ArrowRight, Layers, Lightbulb, PenTool } from "lucide-react";
import { motion } from "framer-motion";

export default function Solution() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-20 bg-background">
        <div className="container max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">The Solution</span>
            <h1 className="text-4xl md:text-5xl font-serif font-medium leading-tight mb-6">
              Strategic Creative Leadership
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              We bridge the gap between business objectives and creative execution.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 border border-border rounded-lg bg-white shadow-sm"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">1. The Strategic Layer</h3>
              <p className="text-muted-foreground leading-relaxed">
                Before a single pixel is drawn, we define the "Why." We analyze market position, customer psychology, and business goals to create a governing thesis.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 border border-border rounded-lg bg-white shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">2. Concept Development</h3>
              <p className="text-muted-foreground leading-relaxed">
                We translate the thesis into creative concepts. This isn't just "ideas" — it's a systematic approach to messaging that scales across channels.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 border border-border rounded-lg bg-white shadow-sm"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <PenTool className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">3. Directed Execution</h3>
              <p className="text-muted-foreground leading-relaxed">
                We oversee production to ensure fidelity. Writers and designers are given clear boundaries and direction, making them 10x more effective.
              </p>
            </motion.div>
          </div>

          <div className="max-w-5xl mx-auto bg-secondary/30 rounded-xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
               {/* Abstract architectural structure */}
              <img 
                src="https://pixabay.com/get/g3e526e3cc070ba4bbfdcaf7f9a1a9a5076ff66eea4c8ffe84216be803cb3aaa087e081ee136ecdfd91dbda97801edc80d6ae9657eed8b2cebc6df71ebd400924_1280.jpg" 
                alt="Minimalist abstract architecture representing structure" 
                className="rounded-lg shadow-lg w-full object-cover aspect-square grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-serif font-medium">Structure Creates Freedom</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Paradoxically, strict strategic constraints allow for better creativity. When your team knows exactly <em>who</em> they are talking to and <em>what</em> they need to say, they can focus on saying it beautifully.
              </p>
              <Link href="/comparison" className="inline-flex items-center text-primary font-medium hover:underline text-lg pt-4">
                See the difference in results <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
