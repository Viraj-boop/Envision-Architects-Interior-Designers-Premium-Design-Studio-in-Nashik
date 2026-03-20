import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Award, Clock, Users, CheckCircle, Lightbulb } from "lucide-react";

const reasons = [
  { icon: Award, title: "5-Star Rated", desc: "Perfect Google rating with consistently delighted clients" },
  { icon: Users, title: "Full-Service Team", desc: "Civil engineers, architects & interior designers under one roof" },
  { icon: Shield, title: "End-to-End Support", desc: "From planning and sanctioning to final handover" },
  { icon: Lightbulb, title: "Creative Excellence", desc: "Unique designs tailored to your lifestyle and brand" },
  { icon: Clock, title: "Timely Delivery", desc: "Disciplined project management with transparent timelines" },
  { icon: CheckCircle, title: "Quality Assured", desc: "Premium materials and meticulous craftsmanship guaranteed" },
];

const WhyChooseSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-36" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="line-gold" />
            <span className="font-body text-[10px] tracking-[0.35em] uppercase text-primary">
              Why Envision
            </span>
            <div className="line-gold rotate-180" />
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-light text-foreground">
            Why Clients <span className="italic text-gradient-gold font-medium">Choose Us</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="flex gap-4 p-6 bg-card/50 border border-border/50 hover:border-primary/20 transition-colors duration-300"
            >
              <r.icon className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <h3 className="font-display text-lg font-medium text-foreground mb-1">{r.title}</h3>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
