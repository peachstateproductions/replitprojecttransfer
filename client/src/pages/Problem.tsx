import { Link } from "wouter";
import { ArrowRight, AlertCircle, Activity, Repeat } from "lucide-react";
import { motion } from "framer-motion";

export default function Problem() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">The Hidden Problem</span>
            <h1 className="text-4xl md:text-5xl font-serif font-medium leading-tight mb-8">
              The "Content Treadmill" Trap
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed font-light mb-12">
              Most organizations believe that more activity equals more results. They hire agencies, hire juniors, and churn out blog posts, social tiles, and whitepapers. Yet, revenue remains flat. Why?
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-4">
              {/* Unsplash image: Busy office, blurred motion, chaotic feel */}
              <div className="aspect-[4/3] bg-secondary rounded-sm overflow-hidden mb-6">
                 {/* office chaos blur */}
                 <img 
                   src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1468&auto=format&fit=crop" 
                   alt="Blurred motion of busy city street representing chaos" 
                   className="w-full h-full object-cover opacity-80"
                 />
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-6">
              <div className="flex gap-4 items-start">
                <Activity className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-lg font-semibold mb-2">High Volume, Low Impact</h3>
                  <p className="text-muted-foreground">Teams are exhausted from hitting publishing deadlines, but no one can articulate how this week's blog post serves the Q4 revenue goal.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Repeat className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-lg font-semibold mb-2">Repetitive Tactics</h3>
                  <p className="text-muted-foreground">"We need a podcast." "We need TikTok." Tactics are chosen based on trends, not strategy.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <AlertCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-lg font-semibold mb-2">Inconsistent Positioning</h3>
                  <p className="text-muted-foreground">Sales says one thing. Marketing says another. The website says a third. The customer is confused.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary/30 p-8 md:p-12 rounded-lg border border-border">
            <h3 className="text-2xl font-serif font-medium mb-4">The Diagnosis</h3>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              This isn't a production problem. You don't need a faster copywriter or a better designer. 
              <br /><br />
              <strong>This is a strategic leadership void.</strong> 
              <br /><br />
              Without a governing strategic layer, creative work defaults to "filling space."
            </p>
            <Link href="/solution" className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
              The Strategic Solution <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
