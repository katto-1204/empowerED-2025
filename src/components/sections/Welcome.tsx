import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const Welcome = () => {
  const [isVisible, setIsVisible] = useState(true);

  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const startWelcome = () => {
      setIsVisible(true);
      window.dispatchEvent(new CustomEvent("audio:welcome"));
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = window.setTimeout(() => setIsVisible(false), 2200);
    };

    startWelcome();
    window.addEventListener("welcome:show", startWelcome as EventListener);

    return () => {
      window.removeEventListener("welcome:show", startWelcome as EventListener);
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.section
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-dark-gradient" />
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />

          <div className="relative z-10 container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-primary uppercase tracking-widest text-sm mb-4">
                Welcome to
              </p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6 leading-tight">
                EmpowerED
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                College of Engineering and Technology student-led innovation and impact.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-10 flex flex-col items-center gap-4"
            >
              <div className="h-2 w-48 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                />
              </div>
              <span className="text-sm text-muted-foreground tracking-widest uppercase">
                Loading...
              </span>
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default Welcome;
