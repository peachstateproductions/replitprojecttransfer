import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Problem() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-widest text-primary uppercase mb-6 block">
              The Hidden Problem
            </span>
            <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] mb-8">
              Why Your Marketing Feels Busy<br />But Never Quite Works
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light max-w-3xl">
              Across dozens of organizations—startups, scale-ups, established enterprises—we see the same pattern. 
              Teams are moving. Content is shipping. But nothing is converting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* Scenarios Section */}
      <section className="py-20 md:py-28 bg-tonal">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              Do Any of These Sound Familiar?
            </h2>
            <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
              These are the symptoms we hear in almost every discovery call. 
              They feel like separate problems. They aren't.
            </p>
          </motion.div>

          <div className="space-y-16">
            {/* Scenario 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-l-2 border-primary pl-8"
            >
              <h3 className="text-2xl font-serif mb-4">
                "We have agencies and freelancers, but they just execute tasks."
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                You've hired talented people. A design agency. A content writer. Maybe a social media contractor. 
                They're all competent. They all deliver on time.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                But every piece of work requires your input. Your direction. Your decision on what to say and how to say it. 
                You've hired hands, not heads.
              </p>
              <p className="text-lg text-foreground font-medium">
                The work gets done. The strategy never does.
              </p>
            </motion.div>

            {/* Scenario 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-l-2 border-primary pl-8"
            >
              <h3 className="text-2xl font-serif mb-4">
                "Our internal team is busy, but they seem to be pulling in different directions."
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Marketing says one thing. Sales has a different pitch. The product team has their own vision. 
                Everyone is working hard. No one is working together.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Meetings happen. Slack channels overflow. Campaigns launch. 
                But when a prospect visits your website, they can't tell what you actually do or why they should care.
              </p>
              <p className="text-lg text-foreground font-medium">
                Activity without alignment is just expensive noise.
              </p>
            </motion.div>

            {/* Scenario 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-l-2 border-primary pl-8"
            >
              <h3 className="text-2xl font-serif mb-4">
                "Our messaging keeps changing. Nothing sticks."
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Last quarter, you were "the most intuitive platform." This quarter, you're "enterprise-grade." 
                Next quarter, someone will suggest "AI-powered."
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Each shift feels logical in the moment. Each abandons the work you just did. 
                Your audience never gets the chance to understand who you are.
              </p>
              <p className="text-lg text-foreground font-medium">
                Without a narrative system, every new idea becomes a restart.
              </p>
            </motion.div>

            {/* Scenario 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-l-2 border-primary pl-8"
            >
              <h3 className="text-2xl font-serif mb-4">
                "We don't have a clear narrative system. Just content."
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Blog posts get written. Social posts get scheduled. Email campaigns go out. 
                But there's no underlying logic. No framework that guides what to say and what to skip.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Every asset is a one-off. Every campaign is reinvented from scratch. 
                The team is exhausted, but there's no compound interest on all that effort.
              </p>
              <p className="text-lg text-foreground font-medium">
                You're not building a brand. You're just publishing.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-primary/20" />

      {/* The Diagnosis */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-8">
              The Diagnosis
            </h2>
            <div className="space-y-6 mb-12">
              <p className="text-xl text-muted-foreground leading-relaxed">
                This isn't a production problem. You don't need a faster copywriter or a better designer. 
                You don't need another agency or a bigger team.
              </p>
              <p className="text-xl text-foreground leading-relaxed font-medium">
                This is a strategic leadership void.
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Without a governing strategic layer—someone or something that holds the vision, 
                defines the narrative, and ensures every piece of work serves the whole—creative output 
                defaults to "filling space."
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed">
                You end up with marketing that looks professional but doesn't persuade. 
                Content that exists but doesn't convert. A brand that's present but not memorable.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/solution" 
                className="inline-flex h-12 items-center justify-center rounded-sm bg-primary px-8 text-sm font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/90"
                data-testid="link-solution-cta"
              >
                See the Solution <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link 
                href="/comparison" 
                className="inline-flex h-12 items-center justify-center rounded-sm border border-primary/30 bg-background px-8 text-sm font-medium text-primary shadow-sm transition-colors hover:bg-accent"
                data-testid="link-comparison"
              >
                Before vs After
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-16 bg-primary">
        <div className="container max-w-4xl mx-auto px-4 md:px-8 text-center">
          <p className="text-2xl md:text-3xl font-serif text-primary-foreground leading-relaxed italic">
            "The difference between companies that grow and companies that plateau 
            is rarely about working harder. It's about working on the right things, 
            in the right sequence, with the right story."
          </p>
        </div>
      </section>
    </div>
  );
}
