import { motion } from "framer-motion";
import { ChevronDown, Rocket } from "lucide-react";
import { useEffect, useState } from "react";

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target date to 30 days from now for demo
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const floatingShapes = [
    { size: 80, x: "10%", y: "20%", delay: 0, rotation: 45 },
    { size: 60, x: "85%", y: "15%", delay: 0.5, rotation: 30 },
    { size: 100, x: "75%", y: "70%", delay: 1, rotation: 60 },
    { size: 50, x: "15%", y: "75%", delay: 1.5, rotation: 15 },
    { size: 40, x: "50%", y: "85%", delay: 2, rotation: 90 },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      
      {/* Floating Geometric Shapes */}
      {floatingShapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute border border-primary/30 rounded-lg"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{ 
            opacity: 0.6, 
            scale: 1, 
            rotate: shape.rotation,
          }}
          transition={{ 
            delay: shape.delay, 
            duration: 1,
            ease: "easeOut"
          }}
        >
          <motion.div
            className="w-full h-full"
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{ 
              duration: 4 + index,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      ))}

      {/* Glowing Orb */}
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full bg-primary/20 blur-[150px]"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <Rocket className="w-5 h-5 text-primary" />
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            CETSO Presents
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.05] sm:leading-tight"
        >
          <span className="text-gradient-orange italic">EmpowerED</span>
          <br />
          <span className="text-foreground">Inspiring Tomorrow's</span>
          <br />
          <span className="text-foreground">Innovators</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto font-serif italic"
        >
          EmpowerED Together: Learn, Create, Innovate
        </motion.p>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-8 mb-10 sm:mb-12"
        >
          {[
            { value: timeLeft.days, label: "Days" },
            { value: timeLeft.hours, label: "Hours" },
            { value: timeLeft.minutes, label: "Minutes" },
            { value: timeLeft.seconds, label: "Seconds" },
          ].map((item, index) => (
            <div key={item.label} className="glass-card p-3 sm:p-4 md:p-6 min-w-[70px] sm:min-w-[80px] md:min-w-[100px]">
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary"
              >
                {String(item.value).padStart(2, "0")}
              </motion.div>
              <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground uppercase tracking-wider mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
        >
          <a
            href="#cta"
            className="btn-magnetic px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-full font-semibold text-base sm:text-lg glow-orange hover:glow-orange-lg transition-all"
          >
            Join the Movement
          </a>
          <a
            href="/assets/EmpowerED-Advocacy-Campaign.pdf"
            download
            className="btn-magnetic px-6 sm:px-8 py-3 sm:py-4 glass-card rounded-full font-semibold text-base sm:text-lg hover:bg-white/10 transition-all"
          >
            Learn More
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-muted-foreground cursor-pointer"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
