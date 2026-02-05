import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase, Handshake } from "lucide-react";

const SDG = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const sdgs = [
    {
      number: 4,
      icon: GraduationCap,
      title: "Quality Education",
      description: "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.",
      details: [
        "Skills development workshops",
        "Practical learning experiences",
        "Access to tech resources",
        "Mentorship programs",
      ],
      color: "from-red-500/20 to-primary/20",
    },
    {
      number: 8,
      icon: Briefcase,
      title: "Decent Work & Economic Growth",
      description: "Promote sustained, inclusive and sustainable economic growth, full and productive employment.",
      details: [
        "Industry connections",
        "Career readiness training",
        "Entrepreneurship support",
        "Job-ready skills",
      ],
      color: "from-purple-500/20 to-primary/20",
    },
    {
      number: 17,
      icon: Handshake,
      title: "Partnerships for Goals",
      description: "Strengthen the means of implementation and revitalize the global partnership for sustainable development.",
      details: [
        "Inter-org collaboration",
        "Community engagement",
        "Resource sharing",
        "Collective impact",
      ],
      color: "from-blue-500/20 to-primary/20",
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden bg-secondary/30" id="sdg">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Aligned with <span className="text-gradient-orange">UN SDGs</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our initiative directly contributes to three Sustainable Development Goals, 
            creating meaningful impact in education, employment, and global partnerships.
          </p>
        </motion.div>

        {/* SDG Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {sdgs.map((sdg, index) => (
            <motion.div
              key={sdg.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="glass-card p-8 h-full card-hover-glow relative overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${sdg.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* SDG Number */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                      <span className="text-2xl font-bold text-primary">
                        {sdg.number}
                      </span>
                    </div>
                    <sdg.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-3">{sdg.title}</h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                    {sdg.description}
                  </p>

                  {/* Details List */}
                  <ul className="space-y-2">
                    {sdg.details.map((detail, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.1 + i * 0.1 }}
                        className="flex items-center gap-2 text-sm"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {detail}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Connecting Lines Animation */}
        <div className="hidden md:block relative mt-12">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute top-1/2 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />
        </div>
      </div>
    </section>
  );
};

export default SDG;
