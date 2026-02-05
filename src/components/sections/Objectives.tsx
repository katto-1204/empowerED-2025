import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Target, Sparkles, Users, BookOpen, Rocket } from "lucide-react";

const Objectives = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const objectives = [
    {
      icon: Target,
      title: "Spark Curiosity in Technology",
      description: "Ignite interest in technology among students who may be unfamiliar with IT, CompEng, EcE, and Information Science through engaging, hands-on experiences.",
    },
    {
      icon: Sparkles,
      title: "Deliver Skill-Building Activities",
      description: "Provide interactive activities that allow participants to develop foundational technical skills in a fun and accessible way.",
    },
    {
      icon: Users,
      title: "Strengthen Collaboration",
      description: "Promote collaboration among GEES, ACES, LISCO, and ITS through unified activities and shared resources.",
    },
    {
      icon: BookOpen,
      title: "Provide Meaningful Resources",
      description: "Offer informative materials and guidance that help participants understand career paths and learning opportunities in tech fields.",
    },
    {
      icon: Rocket,
      title: "Increase Community Awareness",
      description: "Raise the visibility of CETSO and its member organizations, encouraging more students to join and engage with the tech community.",
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden bg-secondary/30" id="objectives">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <motion.div
        style={{ y: bgY }}
        className="absolute -right-24 top-10 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[140px]"
      />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Our <span className="text-gradient-orange">Objectives</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clear goals driving our mission to transform tech education and empower the next generation.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent hidden md:block" />

          {objectives.map((objective, index) => (
            <motion.div
              key={objective.title}
              initial={{ 
                opacity: 0, 
                x: index % 2 === 0 ? -50 : 50 
              }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Number - Desktop */}
              <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex">
                <div className="w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 glow-orange-sm">
                  <span className="text-primary font-bold">{index + 1}</span>
                </div>
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-[calc(50%-3rem)] ${index % 2 === 0 ? "md:pr-0" : "md:pl-0"}`}>
                <div className="glass-card p-6 card-hover-glow group">
                  <div className="flex items-start gap-4">
                    {/* Mobile Number */}
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 md:hidden">
                      <span className="text-primary font-bold text-sm">{index + 1}</span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                          <objective.icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-semibold text-lg">{objective.title}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {objective.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Spacer for opposite side */}
              <div className="hidden md:block w-[calc(50%-3rem)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Objectives;
