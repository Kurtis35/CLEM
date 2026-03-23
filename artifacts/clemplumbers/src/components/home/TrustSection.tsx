import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Clock, Banknote, ShieldCheck, Quote } from "lucide-react";

export function TrustSection() {
  const reviews = [
    {
      name: "Johan van der Merwe",
      location: "Cape Town",
      text: "ClemPlumbers arrived within an hour of my call. Fast, professional, and sorted our burst pipe immediately. Lifesavers!",
    },
    {
      name: "Thandiwe Nkosi",
      location: "Stellenbosch",
      text: "Excellent service! They renovated our entire bathroom and the attention to detail was incredible. Highly recommend their team.",
    },
    {
      name: "David Smith",
      location: "Somerset West",
      text: "Very affordable and transparent with pricing. Fixed our boiler quickly without any hidden costs. Will definitely use them again.",
    }
  ];

  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Trust Badges */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            <Card className="border-border/50 shadow-[0_0_40px_rgba(14,165,233,0.3)] bg-gradient-to-br from-primary via-primary to-primary/90 text-white hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-8 flex flex-col items-center text-center relative z-10">
                <div className="h-16 w-16 rounded-full bg-secondary/20 backdrop-blur-sm border border-secondary/30 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(14,165,233,0.3)] group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Fast Response</h3>
                <p className="text-white/80">We aim to reach you as quickly as possible, especially during emergencies.</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 shadow-xl bg-gradient-to-br from-white to-slate-50 dark:from-card dark:to-card/90 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-8 flex flex-col items-center text-center relative z-10">
                <div className="h-16 w-16 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Banknote className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Affordable Pricing</h3>
                <p className="text-muted-foreground">Transparent quotes with no hidden fees. High quality service that fits your budget.</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 shadow-xl bg-gradient-to-br from-white to-slate-50 dark:from-card dark:to-card/90 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-8 flex flex-col items-center text-center relative z-10">
                <div className="h-16 w-16 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Professional Service</h3>
                <p className="text-muted-foreground">Fully qualified and experienced plumbers ensuring long-lasting, reliable results.</p>
              </CardContent>
            </Card>
          </div>
        </Reveal>

        {/* Reviews */}
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted by homeowners across Western Cape
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say about our plumbing services.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <Card className="h-full bg-card border-border/60 shadow-lg hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondary/50 to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="p-8">
                  <Quote className="absolute top-6 right-6 h-10 w-10 text-secondary/10 group-hover:text-secondary/20 transition-colors" />
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
                    ))}
                  </div>
                  <p className="text-foreground/80 italic mb-6 leading-relaxed relative z-10">
                    "{review.text}"
                  </p>
                  <div className="mt-auto">
                    <p className="font-bold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.location}</p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
