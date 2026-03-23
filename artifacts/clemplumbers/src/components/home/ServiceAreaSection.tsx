import { Reveal } from "@/components/ui/reveal";
import { MapPin, Map } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ServiceAreaSection() {
  const areas = [
    "Cape Town CBD", "Stellenbosch", "Somerset West", 
    "Paarl", "Bellville", "Durbanville", "Milnerton", 
    "Southern Suburbs", "Northern Suburbs", "Atlantic Seaboard"
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary to-primary/95 text-white shadow-2xl p-8 sm:p-16">
              
              {/* Decorative Abstract Map Background */}
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none w-full h-full">
                <Map className="absolute -top-20 -right-20 w-[600px] h-[600px] text-white" />
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-secondary font-semibold uppercase tracking-wider mb-2">Service Area</h2>
                  <h3 className="text-3xl md:text-5xl font-bold mb-6">
                    Proudly Serving the Western Cape
                  </h3>
                  <p className="text-white/80 text-lg mb-8 leading-relaxed">
                    We are local experts. Our teams are strategically positioned across the Western Cape to ensure rapid response times, especially when you have an emergency.
                  </p>
                  <Button 
                    asChild
                    size="lg"
                    className="bg-white text-primary hover:bg-gray-100 rounded-full font-bold px-8 shadow-lg hover:-translate-y-1 transition-transform"
                  >
                    <a href="tel:0658815948">Check Availability</a>
                  </Button>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h4 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <MapPin className="text-secondary" />
                    Key Areas We Cover
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {areas.map((area, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/90">
                        <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        {area}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm text-white/60 italic">
                    *If your area isn't listed, please call us to confirm service availability.
                  </p>
                </div>
              </div>

            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
