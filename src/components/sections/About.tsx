import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, Users, Zap, Target } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Fostering creative thinking and problem-solving skills",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Building bridges between students and industry",
    },
    {
      icon: Zap,
      title: "Experience",
      description: "Hands-on learning through real-world applications",
    },
    {
      icon: Target,
      title: "Impact",
      description: "Creating lasting change in tech education",
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden" id="about">
      {/* Background Elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Animated Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Animated Rings */}
              <motion.div
                className="absolute inset-0 border-2 border-primary/30 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-8 border-2 border-primary/20 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-16 border-2 border-primary/10 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-32 h-32 rounded-2xl bg-primary/20 flex items-center justify-center glow-orange"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Lightbulb className="w-16 h-16 text-primary" />
                </motion.div>
              </div>

              {/* Floating Dots */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-primary"
                  style={{
                    left: `${50 + 40 * Math.cos((i * 60 * Math.PI) / 180)}%`,
                    top: `${50 + 40 * Math.sin((i * 60 * Math.PI) / 180)}%`,
                  }}
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: i * 0.3 
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              About the <span className="text-gradient-orange">Advocacy</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              EmpowerED is a transformative initiative designed to bridge the gap between 
              theoretical knowledge and practical application. Through immersive experiences 
              and hands-on activities, we're preparing the next generation of innovators to 
              tackle real-world challenges in technology and beyond.
            </p>

            <div className="space-y-4 mb-8">
              <div className="glass-card p-6">
                <h3 className="text-xl font-semibold text-primary mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower students with the skills, knowledge, and mindset needed to 
                  thrive in the ever-evolving technological landscape, fostering innovation 
                  and collaboration across disciplines.
                </p>
              </div>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="glass-card p-4 card-hover-glow group cursor-pointer"
                >
                  <item.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
