import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, PenTool, Home, Building2, Ruler, Layers } from "lucide-react";

const services = [
  {
    icon: Compass,
    title: "Architectural Planning",
    desc: "Comprehensive site analysis, conceptual design, and detailed architectural drawings that bring your vision to life.",
  },
  {
    icon: Ruler,
    title: "Structural Designing",
    desc: "Rigorous structural engineering ensuring safety, durability, and compliance with all regulatory standards.",
  },
  {
    icon: Layers,
    title: "Interior Designing",
    desc: "Bespoke interior solutions blending functionality with aesthetics — from space planning to material selection.",
  },
  {
    icon: PenTool,
    title: "Plan Sanctioning",
    desc: "End-to-end support navigating municipal approvals, building permits, and regulatory documentation.",
  },
  {
    icon: Home,
    title: "Residential Spaces",
    desc: "Homes designed as personal sanctuaries — villas, apartments, and bungalows that reflect your lifestyle.",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    desc: "Offices, showrooms, and retail environments optimized for brand impact and operational efficiency.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 lg:py-36" ref={ref}>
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
              What We Do
            </span>
            <div className="line-gold rotate-180" />
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-light text-foreground">
            Comprehensive Design <span className="italic text-gradient-gold font-medium">Services</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="group relative p-8 lg:p-10 bg-card border border-border hover:border-primary/30 transition-all duration-500"
            >
              <service.icon className="w-6 h-6 text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-display text-xl lg:text-2xl font-medium text-foreground mb-3">
                {service.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {service.desc}
              </p>
              <div className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
