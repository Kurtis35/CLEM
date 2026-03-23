import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, ShieldCheck, Clock, Users, Banknote, Award } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section id="home" className="relative w-full min-h-[100vh] flex items-center pt-20 overflow-hidden bg-primary">
      {/* Animated Gradient Orbs */}
      <motion.div 
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-secondary blur-[100px] -translate-y-1/2 translate-x-1/3"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-teal-500 blur-[120px] translate-y-1/3 -translate-x-1/3"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Hero background" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/95 to-primary/100" />
      </div>

      {/* Floating Feature Pills (Desktop Only) */}
      <div className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
        <motion.div 
          className="absolute top-[20%] left-[10%] flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Clock className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium">24/7 Emergency – Fast Response</span>
        </motion.div>
        
        <motion.div 
          className="absolute top-[25%] right-[10%] flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Banknote className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium">Affordable Pricing – No Hidden Fees</span>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-[35%] left-[5%] flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <ShieldCheck className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium">Trusted Service – Western Cape</span>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-[30%] right-[8%] flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <Award className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium">Quality Work – Guaranteed</span>
        </motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 text-secondary-foreground mb-8 backdrop-blur-sm">
              <ShieldCheck size={18} className="text-secondary" />
              <span className="text-sm font-semibold tracking-wide text-white">#1 Plumbing Service in Western Cape</span>
            </div>
          </Reveal>
          
          <Reveal delay={0.2}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
              Reliable Plumbing Solutions <br className="hidden md:block" />
              <span className="text-secondary drop-shadow-sm">You Can Trust.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Fast, affordable, and professional plumbing services for homes and businesses. 
              Available when you need us most, because emergencies don't wait.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Button 
                  asChild 
                  size="lg" 
                  className="w-full sm:w-auto h-14 px-8 bg-secondary hover:bg-secondary/90 text-white rounded-full font-bold text-lg shadow-[0_0_40px_rgba(14,165,233,0.4)] hover:shadow-[0_0_60px_rgba(14,165,233,0.6)] transition-all duration-300"
                >
                  <a href="tel:0658815948">
                    <Phone className="mr-2 h-5 w-5" />
                    Call 065 881 5948
                  </a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Button 
                  asChild 
                  size="lg" 
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-8 bg-white/5 border-white/20 hover:bg-white/10 text-white rounded-full font-bold text-lg backdrop-blur-sm transition-all duration-300"
                >
                  <a href="#contact">
                    Get a Free Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </motion.div>
            </div>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.6}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 pt-10 border-t border-white/10">
              <div className="flex flex-col items-center justify-center">
                <div className="flex items-center text-4xl font-bold text-white mb-2">
                  <Users className="text-secondary mr-3 h-8 w-8" />
                  500+
                </div>
                <p className="text-white/60 font-medium">Happy Clients</p>
              </div>
              <div className="flex flex-col items-center justify-center">
                <div className="flex items-center text-4xl font-bold text-white mb-2">
                  <ShieldCheck className="text-secondary mr-3 h-8 w-8" />
                  10+
                </div>
                <p className="text-white/60 font-medium">Years Experience</p>
              </div>
              <div className="flex flex-col items-center justify-center">
                <div className="flex items-center text-4xl font-bold text-white mb-2">
                  <Clock className="text-secondary mr-3 h-8 w-8" />
                  24/7
                </div>
                <p className="text-white/60 font-medium">Emergency Service</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      
      {/* Wave divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px]" style={{ fill: 'hsl(var(--background))' }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,152.47,120,222.7,111.11,257.6,106.7,290.5,96.3,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
