import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { TrendingUp, Users, MessageSquare, Handshake, Award } from "lucide-react";

const AnimatedCounter = ({ 
  value, 
  suffix = "", 
  isInView 
}: { 
  value: number; 
  suffix?: string; 
  isInView: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span className="text-4xl md:text-5xl font-bold text-gradient-orange">
      {count}{suffix}
    </span>
  );
};

const Outcomes = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const metrics = [
    {
      icon: TrendingUp,
      value: 30,
      suffix: "%",
      label: "Sign-up Increase",
      description: "Expected growth in organization membership",
    },
    {
      icon: Users,
      value: 500,
      suffix: "+",
      label: "Participants",
      description: "Expected event attendance",
    },
    {
      icon: MessageSquare,
      value: 90,
      suffix: "%",
      label: "Positive Feedback",
      description: "Target satisfaction rate",
    },
    {
      icon: Handshake,
      value: 4,
      suffix: "",
      label: "Orgs Collaborating",
      description: "Inter-organization partnerships",
    },
  ];

  const achievements = [
    { title: "Tech Awareness", progress: 85 },
    { title: "Skill Development", progress: 78 },
    { title: "Community Growth", progress: 92 },
    { title: "Industry Connections", progress: 70 },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden" id="outcomes">
      {/* Background Glow */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Expected <span className="text-gradient-orange">Outcomes</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Measurable goals and key performance indicators driving our success.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 text-center card-hover-glow"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <metric.icon className="w-7 h-7 text-primary" />
              </div>
              
              <AnimatedCounter 
                value={metric.value} 
                suffix={metric.suffix} 
                isInView={isInView} 
              />
              
              <h4 className="font-semibold mt-2 mb-1">{metric.label}</h4>
              <p className="text-sm text-muted-foreground">{metric.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Achievement Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-card p-8 max-w-3xl mx-auto"
        >
          <h3 className="text-xl font-semibold mb-6 text-center">Key Impact Areas</h3>
          
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <div key={achievement.title}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{achievement.title}</span>
                  <span className="text-primary font-semibold">{achievement.progress}%</span>
                </div>
                <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${achievement.progress}%` } : {}}
                    transition={{ duration: 1.5, delay: 0.6 + index * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Success Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 glass-card px-6 py-3 glow-orange-sm">
            <Award className="w-6 h-6 text-primary" />
            <span className="font-medium">Committed to Excellence in Tech Education</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Outcomes;
