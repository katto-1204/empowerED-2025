import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Code, 
  Cpu, 
  Database, 
  Lightbulb, 
  Video, 
  UserPlus, 
  Share2
} from "lucide-react";

const Activities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const activities = [
    {
      icon: Code,
      title: "Code Sprint",
      description: "Fast-paced coding challenges testing problem-solving skills and programming knowledge.",
      details: "Participants race against the clock to solve coding puzzles, debug programs, and complete algorithmic challenges. Perfect for showcasing programming prowess.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Cpu,
      title: "Circuit Sprint",
      description: "Hands-on electronics challenges building and troubleshooting circuits.",
      details: "Experience the thrill of electronics engineering through circuit building competitions, component identification, and troubleshooting challenges.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Database,
      title: "Data Hunt",
      description: "Interactive data analysis and information retrieval challenges.",
      details: "Navigate through datasets, uncover hidden patterns, and demonstrate data analysis skills in this exciting treasure hunt-style competition.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Lightbulb,
      title: "Innovation Wall",
      description: "Creative space for sharing ideas and innovative solutions.",
      details: "A collaborative board where participants can post their tech ideas, innovative solutions, and creative concepts. Vote for your favorites!",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Video,
      title: "Information Video",
      description: "Educational videos showcasing career paths and opportunities.",
      details: "Watch curated videos about career opportunities, industry insights, and success stories from tech professionals and alumni.",
      color: "from-red-500 to-rose-500",
    },
    {
      icon: UserPlus,
      title: "Membership Sign-Up Hub",
      description: "Easy registration for CETSO and member organizations.",
      details: "One-stop booth for learning about and joining GEES, ACES, LISCO, and ITS. Meet current members and discover the benefits of joining.",
      color: "from-indigo-500 to-violet-500",
    },
    {
      icon: Share2,
      title: "Social Media Engagement",
      description: "Share your experience and connect with the community online.",
      details: "Participate in social media challenges, share your event experience, and connect with the broader tech community using #EmpowerED2025.",
      color: "from-teal-500 to-cyan-500",
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden bg-secondary/30" id="activities">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Activities & <span className="text-gradient-orange">Events</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Engaging experiences designed to inspire, educate, and connect students with technology.
          </p>
        </motion.div>

        {/* Activities Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10 card-hover-glow group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${activity.color} opacity-[0.08]`} />
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-2xl" />

              <div className="relative z-10 flex items-start gap-6">
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${activity.color} flex items-center justify-center shadow-lg`}
                >
                  <activity.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl md:text-3xl font-bold">{activity.title}</h3>
                    <span className="text-4xl font-black text-white/10">0{index + 1}</span>
                  </div>
                  <p className="mt-2 text-base md:text-lg text-foreground/90 font-medium">
                    {activity.description}
                  </p>
                  <p className="mt-3 text-sm md:text-base text-muted-foreground/90 leading-relaxed">
                    {activity.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
