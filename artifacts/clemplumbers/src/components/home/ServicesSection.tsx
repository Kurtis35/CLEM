import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Zap, Flame, Bath, Thermometer, Droplet, 
  Droplets, RefreshCw, Sprout, Grid3X3, Paintbrush 
} from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Emergency Repairs",
    desc: "Available 24/7 for all emergency plumbing situations. We respond fast to stop the damage."
  },
  {
    icon: Flame,
    title: "Boiler Services",
    desc: "Expert installation, maintenance, and repair of all boiler systems to keep you warm."
  },
  {
    icon: Bath,
    title: "Bathroom Remodeling",
    desc: "Complete bathroom renovation, fitting, and maintenance services."
  },
  {
    icon: Thermometer,
    title: "Central Heating",
    desc: "Installation, repair, and maintenance of central heating systems for ultimate comfort."
  },
  {
    icon: Droplet,
    title: "Drainage Services",
    desc: "Blocked drains cleared quickly and efficiently using modern equipment."
  },
  {
    icon: Droplets,
    title: "Leak Repairs",
    desc: "Find and fix hidden or visible leaks before they cause major property damage."
  },
  {
    icon: RefreshCw,
    title: "Water Pumps",
    desc: "Professional water pump installation, servicing, and pressure optimization."
  },
  {
    icon: Sprout,
    title: "Irrigation Systems",
    desc: "Design and installation of efficient garden irrigation to keep your landscape lush."
  },
  {
    icon: Grid3X3,
    title: "Professional Tiling",
    desc: "Precision tiling for kitchens, bathrooms, floors, and custom splashbacks."
  },
  {
    icon: Paintbrush,
    title: "Painting Services",
    desc: "High-quality interior and exterior painting services to refresh your space."
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-base font-semibold text-secondary uppercase tracking-wider mb-2">What We Do</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Comprehensive Plumbing <br className="hidden sm:block" />& Home Services
            </h3>
            <p className="text-lg text-muted-foreground">
              From minor leaks to major installations, our expert team is equipped to handle all your residential and commercial needs.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={index} delay={index * 0.05}>
                <Card className="group h-full bg-card border-border/50 shadow-sm hover:shadow-[0_0_30px_rgba(14,165,233,0.2)] hover:-translate-y-2 transition-all duration-500 overflow-hidden cursor-default relative">
                  <CardContent className="p-6 relative z-10">
                    <div className="h-14 w-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-secondary group-hover:to-secondary/80 group-hover:text-white group-hover:shadow-lg transition-all duration-300">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-3 group-hover:text-secondary transition-colors duration-300">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.desc}
                    </p>
                  </CardContent>
                  <div className="h-1.5 w-0 bg-gradient-to-r from-secondary to-secondary/80 group-hover:w-full transition-all duration-500 ease-out absolute bottom-0 left-0 z-20" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
