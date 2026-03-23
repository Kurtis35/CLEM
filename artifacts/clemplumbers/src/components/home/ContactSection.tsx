import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for contacting ClemPlumbers. We will get back to you shortly.",
      variant: "default",
    });
    
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Abstract background shape */}
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* BIG CTA Banner */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between text-white shadow-2xl mb-24 border border-secondary/20">
            {/* Background for CTA */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary z-0" />
            <div 
              className="absolute inset-0 opacity-10 mix-blend-overlay z-0" 
              style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} 
            />
            
            <div className="relative z-10 mb-6 md:mb-0 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-2 drop-shadow-md">Need a plumber right now?</h2>
              <p className="text-white/90 text-lg font-medium">We're ready to help — fast and affordable.</p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 bg-white text-secondary hover:bg-gray-100 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all" asChild>
                <a href="tel:0658815948">
                  <Phone className="mr-2 h-5 w-5" /> Call Now
                </a>
              </Button>
              <Button size="lg" className="h-14 px-8 bg-[#25D366] hover:bg-[#20b858] text-white rounded-full font-bold shadow-lg border border-[#25D366]/50 hover:-translate-y-1 transition-all" asChild>
                <a href="https://wa.me/27658815948" target="_blank" rel="noreferrer">
                   WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <Reveal>
              <h2 className="text-secondary font-semibold uppercase tracking-wider mb-2">Get In Touch</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                Contact Us
              </h3>
              <p className="text-muted-foreground text-lg mb-10">
                Have a question or need a quote? Fill out the form, or reach out to us directly via phone or email. Our friendly team is standing by.
              </p>

              <div className="space-y-6">
                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all group hover:border-secondary/30">
                  <CardContent className="p-6 flex items-center gap-5">
                    <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center shrink-0 group-hover:bg-secondary/10 group-hover:scale-110 transition-all duration-300">
                      <Phone className="text-primary group-hover:text-secondary h-6 w-6 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium mb-1">Primary Phone</p>
                      <a href="tel:0658815948" className="text-xl font-bold text-foreground hover:text-secondary transition-colors">
                        065 881 5948
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all group hover:border-secondary/30">
                  <CardContent className="p-6 flex items-center gap-5">
                    <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center shrink-0 group-hover:bg-secondary/10 group-hover:scale-110 transition-all duration-300">
                      <Phone className="text-primary group-hover:text-secondary h-6 w-6 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium mb-1">Secondary Phone</p>
                      <a href="tel:0609168375" className="text-xl font-bold text-foreground hover:text-secondary transition-colors">
                        060 916 8375
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all group hover:border-secondary/30">
                  <CardContent className="p-6 flex items-center gap-5">
                    <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center shrink-0 group-hover:bg-secondary/10 group-hover:scale-110 transition-all duration-300">
                      <Mail className="text-primary group-hover:text-secondary h-6 w-6 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium mb-1">Email Address</p>
                      <a href="mailto:gradiecheza@gmail.com" className="text-lg font-bold text-foreground hover:text-secondary transition-colors break-all">
                        gradiecheza@gmail.com
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div>
            <Reveal delay={0.2}>
              <Card className="border-border/50 shadow-2xl bg-card hover:shadow-[0_0_40px_rgba(14,165,233,0.15)] transition-shadow duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
                <CardContent className="p-8 md:p-10">
                  <h4 className="text-2xl font-bold text-foreground mb-6">Send us a message</h4>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground font-medium">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="h-12 bg-background border-border focus-visible:ring-secondary focus-visible:border-secondary transition-all" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground font-medium">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="065 881 5948" className="h-12 bg-background border-border focus-visible:ring-secondary focus-visible:border-secondary transition-all" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground font-medium">How can we help?</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Describe your plumbing issue or project..." 
                                className="min-h-[150px] bg-background resize-none border-border focus-visible:ring-secondary focus-visible:border-secondary transition-all" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg hover:-translate-y-1 transition-all duration-300"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message <Send className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
