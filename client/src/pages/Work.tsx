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
      {/* Hero */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-widest text-primary uppercase mb-6 block">
              Case Studies
            </span>
            <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] mb-8">
              Strategy in Action
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
              We don't just deliver files. We deliver business outcomes through strategic clarity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* Projects Grid */}
      <section className="py-20 md:py-28 bg-tonal">
        <div className="container max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col h-full bg-background border border-border rounded-sm overflow-hidden"
                data-testid={`card-project-${project.id}`}
              >
                <div className="aspect-video overflow-hidden bg-secondary">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-xs font-semibold uppercase tracking-wider text-primary rounded-sm">
                      {project.clientSector}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                    {project.summary}
                  </p>
                  <div className="border-t border-border pt-6 mt-auto">
                    <strong className="block text-xs font-bold text-primary uppercase tracking-wider mb-3">The Strategic Insight</strong>
                    <p className="text-foreground italic leading-relaxed">
                      "{project.strategicInsight}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Call to action card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col h-full bg-primary rounded-sm p-10 items-center justify-center text-center"
            >
              <h3 className="text-2xl font-serif text-primary-foreground mb-4">Your Story Here?</h3>
              <p className="text-primary-foreground/80 mb-8 max-w-xs leading-relaxed">
                Let's turn your marketing challenges into your next success story.
              </p>
              <Link 
                href="/contact" 
                className="inline-flex h-12 items-center justify-center rounded-sm bg-primary-foreground px-8 text-sm font-semibold text-primary shadow transition-colors hover:bg-primary-foreground/90"
                data-testid="link-start-conversation"
              >
                Start a Conversation <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
