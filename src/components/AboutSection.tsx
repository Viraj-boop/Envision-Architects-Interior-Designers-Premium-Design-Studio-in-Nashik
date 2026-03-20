import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import interiorImg from "@/assets/interior-showcase.jpg";

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "5.0", label: "Google Rating" },
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 lg:py-36 bg-gradient-section" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={interiorImg}
                alt="Luxury interior designed by Envision"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-card border border-border p-6 hidden lg:block">
              <p className="font-display text-4xl font-semibold text-primary">10+</p>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">
                Years of Excellence
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="line-gold" />
              <span className="font-body text-[10px] tracking-[0.35em] uppercase text-primary">
                About Envision
              </span>
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-light text-foreground leading-tight mb-6">
              Where vision meets
              <br />
              <span className="italic text-gradient-gold font-medium">precision</span>
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
              Envision Architects and Interior Designers is a full-service design studio based in
              Nashik, Maharashtra, specializing in creating extraordinary residential and commercial spaces.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
              Our team of skilled civil engineers, architects, and interior designers work in harmony
              to deliver projects that balance aesthetic beauty with structural excellence — from
              architectural planning and sanctioning through structural design to complete interior transformation.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                >
                  <p className="font-display text-2xl lg:text-3xl font-semibold text-primary">{stat.value}</p>
                  <p className="font-body text-[10px] tracking-[0.15em] uppercase text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
