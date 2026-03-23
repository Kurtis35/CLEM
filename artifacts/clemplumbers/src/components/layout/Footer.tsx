import { Wrench, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary pt-20 pb-10 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="bg-secondary text-white p-2 rounded-xl">
                <Wrench size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                ClemPlumbers
              </span>
            </a>
            <p className="text-white/70 leading-relaxed mb-6">
              Professional, reliable, and affordable plumbing services across the Western Cape. Available 24/7 for all your emergency needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-white/70 hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#services" className="text-white/70 hover:text-secondary transition-colors">Our Services</a></li>
              <li><a href="#about" className="text-white/70 hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Top Services</h4>
            <ul className="space-y-4">
              <li className="text-white/70">Emergency Repairs</li>
              <li className="text-white/70">Boiler Installations</li>
              <li className="text-white/70">Bathroom Remodeling</li>
              <li className="text-white/70">Leak Detection</li>
              <li className="text-white/70">Drainage & Piping</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:0658815948" className="flex items-center gap-3 text-white/70 hover:text-secondary transition-colors">
                  <Phone size={18} className="text-secondary shrink-0" />
                  065 881 5948
                </a>
              </li>
              <li>
                <a href="tel:0609168375" className="flex items-center gap-3 text-white/70 hover:text-secondary transition-colors">
                  <Phone size={18} className="text-secondary shrink-0" />
                  060 916 8375
                </a>
              </li>
              <li>
                <a href="mailto:gradiecheza@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-secondary transition-colors">
                  <Mail size={18} className="text-secondary shrink-0" />
                  gradiecheza@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin size={18} className="text-secondary shrink-0 mt-1" />
                <span>Western Cape,<br/>South Africa</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            &copy; {currentYear} ClemPlumbers. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
