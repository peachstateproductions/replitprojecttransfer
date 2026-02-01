import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border mt-auto">
      <div className="container max-w-7xl mx-auto py-12 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <span className="font-serif text-xl font-bold tracking-tight text-foreground block mb-4">
              PEACH STATE PRODUCTIONS
            </span>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              Transforming marketing from a production treadmill into a strategic asset. 
              We help leaders align creative output with business objectives.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/work" className="text-sm text-foreground/80 hover:text-primary transition-colors">Our Work</Link></li>
              <li><Link href="/process" className="text-sm text-foreground/80 hover:text-primary transition-colors">Process</Link></li>
              <li><Link href="/contact" className="text-sm text-foreground/80 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Connect</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-foreground/80 hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-sm text-foreground/80 hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="text-sm text-foreground/80 hover:text-primary transition-colors">Email Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Peach State Productions. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
