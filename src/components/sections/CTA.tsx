import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { QrCode, ArrowRight, Users, BookOpen, Mail } from "lucide-react";

const CTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const actions = [
    {
      icon: Users,
      label: "Join CETSO",
      description: "Become part of our community",
      href: "https://www.facebook.com/HcdcCetsoOfficial",
    },
    {
      icon: BookOpen,
      label: "Learn More",
      description: "Explore our programs",
      href: "https://www.facebook.com/HcdcCetsoOfficial",
    },
    {
      icon: Mail,
      label: "Contact Us",
      description: "Get in touch",
      href: "https://www.facebook.com/HcdcCetsoOfficial",
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden bg-secondary/30" id="cta">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[200px]" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Get <span className="text-gradient-orange">Involved</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to be part of the movement? Join us in empowering the next generation of innovators.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* QR Code Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <div className="inline-block glass-card p-8 glow-orange mb-8">
              <div className="w-48 h-48 md:w-56 md:h-56 bg-foreground rounded-2xl p-4 mx-auto relative overflow-hidden">
                {/* Placeholder QR Pattern */}
                <div className="w-full h-full grid grid-cols-7 gap-1">
                  {[...Array(49)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`rounded-sm ${Math.random() > 0.5 ? "bg-background" : "bg-transparent"}`}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.01 }}
                    />
                  ))}
                </div>
                <div className="absolute inset-4 flex items-center justify-center">
                  <QrCode className="w-full h-full text-background opacity-30" />
                </div>
              </div>
            </div>
            
            <h3 className="text-2xl font-semibold mb-4">Scan to Sign Up</h3>
            <p className="text-muted-foreground mb-6">
              Quick registration for the event and organization membership.
            </p>

            {/* Hashtag */}
            <div className="inline-block">
              <span className="text-2xl md:text-3xl font-bold text-gradient-orange">
                #EmpowerED2025
              </span>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            {actions.map((action, index) => (
              <motion.a
                key={action.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                href={action.href}
                target="_blank"
                rel="noreferrer"
                className="w-full glass-card p-5 flex items-center justify-between group card-hover-glow text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <action.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{action.label}</h4>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </motion.a>
            ))}

            {/* Primary CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="w-full bg-primary text-primary-foreground py-5 rounded-xl font-semibold text-lg glow-orange hover:glow-orange-lg transition-all btn-magnetic"
            >
              Join the Movement Today
            </motion.button>
          </motion.div>
        </div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">Join our community</p>
          <div className="flex justify-center items-center gap-8">
            {/* Placeholder social icons */}
            {["facebook", "twitter", "instagram", "linkedin"].map((social, index) => (
              <motion.div
                key={social}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 1.1 + index * 0.1 }}
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
              >
                <span className="text-lg font-bold text-primary">{social[0].toUpperCase()}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
