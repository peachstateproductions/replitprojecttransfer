import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useCreateLead } from "@/hooks/use-leads";
import { api } from "@shared/routes";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

const formSchema = api.leads.create.input;
type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { mutate, isPending } = useCreateLead();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      challenge: "",
    },
  });

  function onSubmit(values: FormValues) {
    mutate(values, {
      onSuccess: () => {
        form.reset();
      }
    });
  }

  return (
    <div className="flex flex-col min-h-screen bg-secondary/20">
      <div className="flex-grow container max-w-7xl mx-auto px-4 md:px-8 py-20 flex flex-col md:flex-row gap-12 lg:gap-24">
        {/* Left Side: Editorial Text */}
        <div className="md:w-1/2">
          <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">Let's Fix the System</span>
          <h1 className="text-4xl md:text-5xl font-serif font-medium leading-tight mb-8">
            Ready to stop churning and start growing?
          </h1>
          <p className="text-xl text-muted-foreground font-light mb-8">
            We only work with a handful of clients at a time to ensure high-touch strategic oversight.
          </p>
          <div className="space-y-6 text-foreground/80">
            <p>
              <strong>Ideal for:</strong> Founders, CMOs, and Marketing VPs who feel their team is busy but ineffective.
            </p>
            <p>
              <strong>Not for:</strong> Companies looking for cheap content production or quick-fix hacks.
            </p>
          </div>
          
          <div className="mt-12 p-6 bg-white border border-border rounded-lg shadow-sm">
            <h3 className="font-serif text-lg font-semibold mb-2">Direct Contact</h3>
            <p className="text-muted-foreground">hello@peachstateproductions.com</p>
            <p className="text-muted-foreground">+1 (555) 123-4567</p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-1/2">
          <div className="bg-white p-8 md:p-10 rounded-lg shadow-lg border border-border">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" className="bg-secondary/10" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="jane@company.com" className="bg-secondary/10" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company</FormLabel>
                      <FormControl>
                        <Input placeholder="Acme Corp" className="bg-secondary/10" {...field} value={field.value || ''} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="challenge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What is your biggest marketing frustration?</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="e.g. We create lots of content but leads are flat..." 
                          className="min-h-[120px] bg-secondary/10"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  disabled={isPending}
                  className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    "Request Consultation"
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
