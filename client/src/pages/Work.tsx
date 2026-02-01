import { useProjects } from "@/hooks/use-projects";
import { Link } from "wouter";
import { ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Work() {
  const { data: projects, isLoading, error } = useProjects();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-destructive">
        Error loading projects
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-20 bg-background">
        <div className="container max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-16 max-w-2xl">
            <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">Case Studies</span>
            <h1 className="text-4xl md:text-5xl font-serif font-medium leading-tight mb-6">
              Strategy in Action
            </h1>
            <p className="text-xl text-muted-foreground font-light">
              We don't just deliver files. We deliver business outcomes through strategic clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col h-full bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-video overflow-hidden bg-secondary">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <span className="inline-block px-2 py-1 bg-secondary text-xs font-semibold uppercase tracking-wider text-muted-foreground rounded-sm">
                      {project.clientSector}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">
                    {project.summary}
                  </p>
                  <div className="border-t border-border pt-4 mt-auto">
                    <strong className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">The Strategic Insight</strong>
                    <p className="text-sm text-foreground italic">
                      "{project.strategicInsight}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Call to action card */}
            <div className="flex flex-col h-full bg-secondary/30 border border-dashed border-border rounded-lg p-8 items-center justify-center text-center">
              <h3 className="text-xl font-serif font-bold mb-3">Your Case Study Here?</h3>
              <p className="text-muted-foreground mb-6 max-w-xs">
                Let's turn your marketing challenges into your next success story.
              </p>
              <Link href="/contact" className="inline-flex items-center text-primary font-medium hover:underline">
                Start a Conversation <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
