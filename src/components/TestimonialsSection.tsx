import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Patil",
    text: "Envision transformed our dream home into reality. Their attention to detail and creative vision exceeded all expectations. The team handled everything from planning to execution flawlessly.",
    rating: 5,
  },
  {
    name: "Priya Deshmukh",
    text: "Outstanding interior design work for our office space. Professional, punctual, and incredibly creative. The result has elevated our brand image significantly.",
    rating: 5,
  },
  {
    name: "Amit Kulkarni",
    text: "From architectural planning to sanctioning, the process was seamless. Their structural designs are not only beautiful but also practical and future-proof.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-36 bg-gradient-section" ref={ref}>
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
              Client Stories
            </span>
            <div className="line-gold rotate-180" />
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-light text-foreground">
            What Our Clients <span className="italic text-gradient-gold font-medium">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="p-8 bg-card border border-border hover:border-primary/20 transition-all duration-500"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="font-body text-sm text-secondary-foreground leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="font-display text-base font-medium text-foreground">{t.name}</span>
                <div className="flex">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-3 h-3 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 border border-border">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
              ))}
            </div>
            <span className="font-body text-xs text-muted-foreground tracking-wide">
              5.0 Rating · 5 Google Reviews
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
