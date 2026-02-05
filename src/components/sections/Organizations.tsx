import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X, ExternalLink, Users, Award, Calendar } from "lucide-react";

const Organizations = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedOrg, setSelectedOrg] = useState<typeof childOrgs[number] | null>(null);

  const childOrgs = [
    {
      acronym: "GEES",
      name: "Guild of Electronics Engineering Students",
      description: "Fostering excellence in electronics engineering through innovation and practical applications.",
      longDescription: "GEES is dedicated to empowering electronics engineering students through hands-on workshops, industry partnerships, and cutting-edge projects. We bridge the gap between theoretical knowledge and real-world applications.",
      members: 150,
      founded: 2018,
      focus: ["Circuit Design", "IoT Projects", "Robotics", "Embedded Systems"],
      color: "from-cyan-500 to-blue-500",
      link: "https://www.facebook.com/hcdcgees",
    },
    {
      acronym: "ACES",
      name: "Alliance of Computer Engineering Students",
      description: "Building the future of computing through collaborative learning and development.",
      longDescription: "ACES brings together passionate computer engineering students to explore software, hardware, and everything in between. Our focus is on creating well-rounded engineers ready for industry challenges.",
      members: 180,
      founded: 2015,
      focus: ["Software Development", "Hardware Design", "AI/ML", "Networking"],
      color: "from-violet-500 to-purple-500",
      link: "https://www.facebook.com/AllianceofComputerEngineeringStudents",
    },
    {
      acronym: "LISCO",
      name: "Library Information Science Organization",
      description: "Advancing information management and digital literacy in the modern age.",
      longDescription: "LISCO champions the importance of information science in the digital era. We train future information professionals equipped with both traditional and modern library science skills.",
      members: 120,
      founded: 2016,
      focus: ["Data Management", "Digital Archives", "Information Systems", "Research Methods"],
      color: "from-emerald-500 to-teal-500",
      link: "https://www.facebook.com/profile.php?id=100089536490888",
    },
    {
      acronym: "ITS",
      name: "Information Technology Society",
      description: "Empowering IT professionals through continuous learning and innovation.",
      longDescription: "ITS is the hub for information technology enthusiasts. We provide platforms for learning, networking, and showcasing IT skills through various events and competitions.",
      members: 200,
      founded: 2014,
      focus: ["Web Development", "Cybersecurity", "Cloud Computing", "Mobile Apps"],
      color: "from-orange-500 to-red-500",
      link: "https://www.facebook.com/hcdcits",
    },
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden" id="organizations">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Our <span className="text-gradient-orange">Organizations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            United under CETSO, four dynamic organizations come together to create 
            a comprehensive tech education ecosystem.
          </p>
        </motion.div>

        {/* CETSO Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card p-8 md:p-12 mb-12 text-center relative overflow-hidden glow-orange"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gradient-orange">
              CETSO
            </h3>
            <p className="text-xl md:text-2xl font-serif italic text-muted-foreground mb-4">
              College of Engineering & Technology Student Organization
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The umbrella organization that unites all technology-focused student groups, 
              fostering collaboration and excellence in engineering and technology education.
            </p>
          </div>
        </motion.div>

        {/* Child Organizations Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {childOrgs.map((org, index) => (
            <motion.div
              key={org.acronym}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              onClick={() => setSelectedOrg(org)}
              className="glass-card p-6 cursor-pointer card-hover-glow group relative overflow-hidden"
            >
              {/* Gradient Accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${org.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
              
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className={`text-2xl font-bold bg-gradient-to-r ${org.color} bg-clip-text text-transparent`}>
                    {org.acronym}
                  </h4>
                  <p className="text-sm text-muted-foreground">{org.name}</p>
                </div>
                <a
                  href={org.link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="p-1"
                >
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
              
              <p className="text-muted-foreground text-sm mb-4">
                {org.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {org.members} members
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Est. {org.founded}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        {selectedOrg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedOrg(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 max-w-lg w-full relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${selectedOrg.color}`} />
              
              <button
                onClick={() => setSelectedOrg(null)}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className={`text-3xl font-bold mb-2 bg-gradient-to-r ${selectedOrg.color} bg-clip-text text-transparent`}>
                {selectedOrg.acronym}
              </h3>
              <p className="text-lg text-muted-foreground mb-4">{selectedOrg.name}</p>
              <p className="text-muted-foreground mb-6">{selectedOrg.longDescription}</p>

              <div className="flex items-center gap-6 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>{selectedOrg.members} Members</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span>Founded {selectedOrg.founded}</span>
                </div>
              </div>

              <h4 className="font-semibold mb-3">Focus Areas</h4>
              <div className="flex flex-wrap gap-2">
                {selectedOrg.focus.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <a
                href={selectedOrg.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                Visit Facebook
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Organizations;
