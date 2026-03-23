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
                <Card className="group h-full bg-card border-border/50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-default">
                  <CardContent className="p-6">
                    <div className="h-14 w-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-3 group-hover:text-secondary transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.desc}
                    </p>
                  </CardContent>
                  <div className="h-1 w-0 bg-secondary group-hover:w-full transition-all duration-500 absolute bottom-0 left-0" />
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
