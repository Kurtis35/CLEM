import { Reveal } from "@/components/ui/reveal";
import { Smile, Award, Zap, Tag } from "lucide-react";

export function WhyChooseUsSection() {
  const points = [
    {
      icon: Smile,
      title: "Customer Satisfaction",
      desc: "Your satisfaction is our guarantee. We don't leave until the job is done right."
    },
    {
      icon: Award,
      title: "Quality Workmanship",
      desc: "We use the best materials and follow strict quality standards for lasting results."
    },
    {
      icon: Zap,
      title: "Fast Response Times",
      desc: "Plumbing issues can't wait. Our local teams are dispatched quickly to your location."
    },
    {
      icon: Tag,
      title: "Competitive Pricing",
      desc: "Premium service doesn't have to break the bank. We offer fair, upfront pricing."
    }
  ];

  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div>
            <Reveal direction="left">
              <h2 className="text-secondary font-semibold uppercase tracking-wider mb-2">Why Choose Us</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                The preferred choice for homeowners and businesses.
              </h3>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                With years of experience serving the Western Cape, we've built a reputation on reliability, transparency, and unmatched expertise. When you call ClemPlumbers, you're calling the best.
              </p>
              
              <div className="flex gap-4">
                <div className="h-20 w-32 rounded-2xl bg-white/10 border border-white/20 flex flex-col items-center justify-center backdrop-blur-sm">
                  <span className="text-3xl font-bold text-secondary">A+</span>
                  <span className="text-xs text-white/70 uppercase tracking-wider mt-1">Rating</span>
                </div>
                <div className="h-20 w-32 rounded-2xl bg-white/10 border border-white/20 flex flex-col items-center justify-center backdrop-blur-sm">
                  <span className="text-3xl font-bold text-secondary">24/7</span>
                  <span className="text-xs text-white/70 uppercase tracking-wider mt-1">Support</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((point, i) => {
              const Icon = point.icon;
              return (
                <Reveal key={i} delay={i * 0.1} direction="up">
                  <div className="bg-white/5 border border-white/10 backdrop-blur-md p-6 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                    <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-4">
                      <Icon className="text-white h-6 w-6" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">{point.title}</h4>
                    <p className="text-white/70 text-sm leading-relaxed">{point.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
