import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { num: "01", title: "Consultation", desc: "Understanding your vision, requirements, budget, and timeline through in-depth discussion." },
  { num: "02", title: "Design & Planning", desc: "Creating detailed architectural plans, 3D visualizations, and material specifications." },
  { num: "03", title: "Approvals", desc: "Navigating municipal sanctioning, permits, and regulatory compliance on your behalf." },
  { num: "04", title: "Execution", desc: "Meticulous project management ensuring quality construction and interior finishing." },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-24 lg:py-36" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="line-gold" />
            <span className="font-body text-[10px] tracking-[0.35em] uppercase text-primary">
              How We Work
            </span>
            <div className="line-gold rotate-180" />
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-light text-foreground">
            Our <span className="italic text-gradient-gold font-medium">Process</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="relative text-center lg:text-left"
            >
              <span className="font-display text-6xl lg:text-7xl font-light text-border/60">{step.num}</span>
              <h3 className="font-display text-xl font-medium text-foreground mt-2 mb-3">{step.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-px bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
