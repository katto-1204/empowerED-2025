import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";

const Footer = () => {
  const organizations = [
    { name: "CETSO", description: "Parent Organization" },
    { name: "GEES", description: "Electronics Engineering" },
    { name: "ACES", description: "Computer Engineering" },
    { name: "LISCO", description: "Information Science" },
    { name: "ITS", description: "Information Technology" },
  ];

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Organizations", href: "#organizations" },
    { label: "Activities", href: "#activities" },
    { label: "Timeline", href: "#timeline" },
    { label: "Get Involved", href: "#cta" },
  ];

  const resources = [
    { label: "Event Guidelines", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container-custom relative z-10 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-2xl font-bold text-gradient-orange mb-4"
            >
              EmpowerED
            </motion.h3>
            <p className="text-muted-foreground mb-6 font-serif italic">
              "EmpowerED Together: Learn, Create, Innovate"
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <a
                  href="https://www.facebook.com/HcdcCetsoOfficial"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  https://www.facebook.com/HcdcCetsoOfficial
                </a>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Holy Cross of Davao College Sta.Ana</span>
              </div>
            </div>
          </div>

          {/* Organizations */}
          <div>
            <h4 className="font-semibold mb-4">Organizations</h4>
            <ul className="space-y-3">
              {organizations.map((org) => (
                <li key={org.name}>
                  <a 
                    href="#organizations" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="font-medium text-foreground">{org.name}</span>
                    <span className="text-muted-foreground/70">- {org.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="text-sm font-medium mb-2">Stay Updated</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <p>© 2025 EmpowerED by CETSO. All rights reserved.</p>
            <p>Designed and Developed by Catherine Arnado</p>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {["F", "T", "I", "L"].map((letter, index) => (
              <motion.a
                key={letter}
                href="#"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                {letter}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
