import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <Reveal direction="right" className="order-2 lg:order-1 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={`${import.meta.env.BASE_URL}images/about-plumber.png`} 
                alt="Professional Plumber" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block border border-border">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-secondary/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="font-bold text-xl text-foreground">100%</p>
                  <p className="text-muted-foreground text-sm font-medium">Licensed & Insured</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal direction="left">
              <h2 className="text-secondary font-semibold uppercase tracking-wider mb-2">About ClemPlumbers</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Dedicated to delivering reliable, high-quality plumbing solutions.
              </h3>
              
              <div className="space-y-4 text-lg text-muted-foreground mb-8">
                <p>
                  ClemPlumbers is a premier plumbing company serving residential and commercial clients across the Western Cape. We pride ourselves on efficiency, professionalism, and long-lasting results.
                </p>
                <p>
                  Whether you're dealing with a midnight emergency burst pipe, planning a complete bathroom renovation, or simply need routine maintenance, our team of certified experts brings the same level of dedication and excellence to every job.
                </p>
              </div>

              <ul className="space-y-3 mb-10">
                {["Locally owned and operated", "Fully licensed and insured professionals", "Upfront pricing with no hidden fees", "State-of-the-art tools and techniques"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                    <CheckCircle2 className="text-secondary h-5 w-5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button 
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <a href="#contact">
                  Contact Us Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
