import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, CheckCircle, Clock } from "lucide-react";

const Timeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedPhase, setExpandedPhase] = useState<number | null>(0);

  const phases = [
    {
      title: "1 Week Before",
      date: "Preparation Phase",
      icon: Clock,
      tasks: [
        "Finalize booth materials and supplies",
        "Complete promotional materials distribution",
        "Conduct final team briefings",
        "Set up social media campaigns",
        "Prepare registration systems",
        "Coordinate with venue management",
      ],
    },
    {
      title: "Event Day",
      date: "Main Event",
      icon: Calendar,
      tasks: [
        "Early morning booth setup",
        "Technical equipment testing",
        "Welcome participants",
        "Run all activities simultaneously",
        "Document event through photos/videos",
        "Engage with attendees throughout",
        "Collect participant feedback",
        "Evening wrap-up and cleanup",
      ],
    },
    {
      title: "1-2 Days After",
      date: "Follow-up Phase",
      icon: CheckCircle,
      tasks: [
        "Process and organize feedback data",
        "Send thank-you messages to participants",
        "Compile event documentation",
        "Share event highlights on social media",
        "Conduct team debrief session",
        "Prepare final event report",
      ],
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden" id="timeline">
      {/* Background */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Event <span className="text-gradient-orange">Timeline</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured approach ensuring smooth execution from preparation to follow-up.
          </p>
        </motion.div>

        {/* Timeline Phases */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-primary/20 hidden md:block" />

            {phases.map((phase, index) => (
              <motion.div
                key={phase.title}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative mb-8"
              >
                {/* Timeline Marker */}
                <div className="absolute left-0 top-0 hidden md:block">
                  <div 
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      expandedPhase === index 
                        ? "bg-primary glow-orange" 
                        : "bg-secondary border-2 border-primary/30"
                    }`}
                    onClick={() => setExpandedPhase(expandedPhase === index ? null : index)}
                  >
                    <phase.icon className={`w-6 h-6 ${expandedPhase === index ? "text-primary-foreground" : "text-primary"}`} />
                  </div>
                </div>

                {/* Content Card */}
                <div 
                  className={`md:ml-24 glass-card overflow-hidden transition-all cursor-pointer ${
                    expandedPhase === index ? "glow-orange-sm" : ""
                  }`}
                  onClick={() => setExpandedPhase(expandedPhase === index ? null : index)}
                >
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      {/* Mobile Icon */}
                      <div 
                        className={`w-12 h-12 rounded-full flex items-center justify-center md:hidden ${
                          expandedPhase === index 
                            ? "bg-primary" 
                            : "bg-secondary border-2 border-primary/30"
                        }`}
                      >
                        <phase.icon className={`w-5 h-5 ${expandedPhase === index ? "text-primary-foreground" : "text-primary"}`} />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold">{phase.title}</h3>
                        <p className="text-sm text-muted-foreground">{phase.date}</p>
                      </div>
                      
                      <motion.div
                        animate={{ rotate: expandedPhase === index ? 180 : 0 }}
                        className="text-muted-foreground"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Expandable Tasks */}
                    <motion.div
                      initial={false}
                      animate={{ 
                        height: expandedPhase === index ? "auto" : 0,
                        opacity: expandedPhase === index ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-border">
                        <div className="grid sm:grid-cols-2 gap-3">
                          {phase.tasks.map((task, taskIndex) => (
                            <motion.div
                              key={task}
                              initial={{ opacity: 0, x: -10 }}
                              animate={expandedPhase === index ? { opacity: 1, x: 0 } : {}}
                              transition={{ delay: taskIndex * 0.05 }}
                              className="flex items-start gap-2 text-sm"
                            >
                              <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground">{task}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
