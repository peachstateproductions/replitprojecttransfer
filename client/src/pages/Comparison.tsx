import { Link } from "wouter";
import { Check, X } from "lucide-react";

export default function Comparison() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="py-20 md:py-28">
        <div className="container max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">Before vs After</span>
            <h1 className="text-4xl md:text-5xl font-serif font-medium leading-tight">
              The Impact of Strategy
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border rounded-lg overflow-hidden shadow-sm">
            {/* The Old Way */}
            <div className="bg-secondary/20 p-8 md:p-12 border-b md:border-b-0 md:border-r border-border">
              <h3 className="text-2xl font-serif font-bold mb-2 text-muted-foreground">Typical Approach</h3>
              <p className="text-sm uppercase tracking-wider text-muted-foreground mb-8">"Feeding the Beast"</p>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Reactive Content</strong>
                    <p className="text-muted-foreground text-sm">Posting because "we haven't posted in a while."</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Generic Messaging</strong>
                    <p className="text-muted-foreground text-sm">Using buzzwords like "innovative," "solutions," and "robust" that mean nothing.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Siloed Efforts</strong>
                    <p className="text-muted-foreground text-sm">Ads don't match the landing page. Sales deck tells a different story.</p>
                  </div>
                </li>
                 <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Vanity Metrics</strong>
                    <p className="text-muted-foreground text-sm">Celebrating "likes" while pipeline revenue stagnates.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* The New Way */}
            <div className="bg-white p-8 md:p-12">
              <h3 className="text-2xl font-serif font-bold mb-2 text-primary">Strategic Approach</h3>
              <p className="text-sm uppercase tracking-wider text-primary mb-8">"Revenue-Driven System"</p>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Intentional Campaigns</strong>
                    <p className="text-muted-foreground text-sm">Every piece of content maps to a specific buyer stage and objection.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Sharp Positioning</strong>
                    <p className="text-muted-foreground text-sm">Courageous messaging that polarizes the market and attracts the right fit.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Unified Narrative</strong>
                    <p className="text-muted-foreground text-sm">The brand speaks with one voice across every touchpoint.</p>
                  </div>
                </li>
                 <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Business Outcomes</strong>
                    <p className="text-muted-foreground text-sm">Marketing measured by qualified leads, velocity, and close rate.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link href="/work" className="inline-flex h-12 items-center justify-center rounded-sm bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
              See Real World Examples
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
