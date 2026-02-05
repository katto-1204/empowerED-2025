import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { PieChart } from "recharts";

const Budget = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const budgetItems = [
    { 
      name: "Booth Setup", 
      amount: 4500, 
      percentage: 47,
      description: "Materials, decorations, displays, and structural elements",
      color: "bg-primary"
    },
    { 
      name: "Mini Challenges", 
      amount: 2000, 
      percentage: 21,
      description: "Equipment and supplies for interactive activities",
      color: "bg-accent"
    },
    { 
      name: "Prizes", 
      amount: 1500, 
      percentage: 16,
      description: "Awards and incentives for competition winners",
      color: "bg-orange-bright"
    },
    { 
      name: "Tech Supplies", 
      amount: 1500, 
      percentage: 16,
      description: "Electronic components, cables, and technical equipment",
      color: "bg-orange-dark"
    },
  ];

  const total = budgetItems.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section ref={ref} className="section-padding relative overflow-hidden bg-secondary/30" id="budget">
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
            Budget <span className="text-gradient-orange">Breakdown</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent allocation of resources to maximize event impact and participant experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Chart Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Donut Chart SVG */}
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {budgetItems.map((item, index) => {
                  const previousPercentage = budgetItems
                    .slice(0, index)
                    .reduce((sum, i) => sum + i.percentage, 0);
                  const circumference = 2 * Math.PI * 35;
                  const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
                  const strokeDashoffset = -(previousPercentage / 100) * circumference;
                  
                  const colors = [
                    "hsl(18, 100%, 60%)",
                    "hsl(24, 100%, 55%)",
                    "hsl(27, 100%, 63%)",
                    "hsl(14, 85%, 55%)",
                  ];

                  return (
                    <motion.circle
                      key={item.name}
                      cx="50"
                      cy="50"
                      r="35"
                      fill="none"
                      stroke={colors[index]}
                      strokeWidth="12"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      initial={{ strokeDasharray: `0 ${circumference}` }}
                      animate={isInView ? { strokeDasharray } : {}}
                      transition={{ duration: 1, delay: 0.3 + index * 0.2 }}
                      className="filter drop-shadow-lg"
                    />
                  );
                })}
              </svg>

              {/* Center Total */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-sm text-muted-foreground"
                  >
                    Total Budget
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 1 }}
                    className="text-3xl md:text-4xl font-bold text-gradient-orange"
                  >
                    ₱{total.toLocaleString()}
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Budget Items List */}
          <div className="space-y-4">
            {budgetItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass-card p-5 card-hover-glow group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${item.color}`} />
                    <h4 className="font-semibold">{item.name}</h4>
                  </div>
                  <span className="text-xl font-bold text-primary">
                    ₱{item.amount.toLocaleString()}
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="relative h-2 bg-muted rounded-full overflow-hidden mb-2">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${item.percentage}%` } : {}}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <p className="text-muted-foreground">{item.description}</p>
                  <span className="text-muted-foreground">{item.percentage}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Budget;
