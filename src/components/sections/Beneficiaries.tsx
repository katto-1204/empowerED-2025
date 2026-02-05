import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { User, Search, Lightbulb, Building2 } from "lucide-react";

const Beneficiaries = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rightGlowY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const leftGlowY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const beneficiaries = [
    {
      icon: User,
      title: "Curious Students",
      description: "Students who are curious about technology but unfamiliar with IT, Computer Engineering, Electronics Engineering, or Information Science.",
      stats: "500+ Expected",
      traits: ["Tech Curious", "Open Minded", "Eager to Learn"],
    },
    {
      icon: Search,
      title: "Skill Seekers",
      description: "Individuals looking to acquire new technical skills or enhance existing ones through hands-on experience and practical workshops.",
      stats: "300+ Expected",
      traits: ["Self-Motivated", "Goal Oriented", "Skill Focused"],
    },
    {
      icon: Lightbulb,
      title: "Future Innovators",
      description: "Students interested in pursuing careers in technology and innovation, seeking guidance and resources for their journey.",
      stats: "200+ Expected",
      traits: ["Visionary", "Creative", "Ambitious"],
    },
    {
      icon: Building2,
      title: "CETSO Organizations",
      description: "Members of GEES, ACES, LISCO, and ITS who will benefit from strengthened inter-organization collaboration and resources.",
      stats: "650+ Members",
      traits: ["Collaborative", "Engaged", "Community Driven"],
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden" id="beneficiaries">
      {/* Background Glow */}
      <motion.div
        style={{ y: rightGlowY }}
        className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]"
      />
      <motion.div
        style={{ y: leftGlowY }}
        className="absolute left-0 bottom-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]"
      />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Target <span className="text-gradient-orange">Beneficiaries</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empowering diverse groups of students and professionals to thrive in the tech ecosystem.
          </p>
        </motion.div>

        {/* Beneficiary Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {beneficiaries.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card p-8 card-hover-glow group relative overflow-hidden"
            >
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                {/* Icon & Stats */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {item.stats}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {item.description}
                </p>

                {/* Traits */}
                <div className="flex flex-wrap gap-2">
                  {item.traits.map((trait) => (
                    <span
                      key={trait}
                      className="px-3 py-1 rounded-full border border-border text-xs text-muted-foreground"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Total Impact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="glass-card inline-block px-12 py-8 glow-orange">
            <p className="text-muted-foreground mb-2">Expected Total Impact</p>
            <p className="text-5xl font-bold text-gradient-orange">1,650+</p>
            <p className="text-muted-foreground mt-2">Students & Professionals</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Beneficiaries;
