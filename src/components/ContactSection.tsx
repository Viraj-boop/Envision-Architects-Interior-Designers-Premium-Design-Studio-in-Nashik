import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MapPin, Clock, Mail, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 lg:py-36 bg-gradient-section" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="line-gold" />
              <span className="font-body text-[10px] tracking-[0.35em] uppercase text-primary">
                Get in Touch
              </span>
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-light text-foreground mb-6">
              Let's create
              <br />
              something <span className="italic text-gradient-gold font-medium">extraordinary</span>
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-10 max-w-md">
              Ready to transform your space? Book a free consultation and let's discuss
              how we can bring your architectural vision to life.
            </p>

            <div className="space-y-6">
              <a href="tel:08779261628" className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center border border-border group-hover:border-primary transition-colors">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Call Us</p>
                  <p className="font-body text-sm text-foreground group-hover:text-primary transition-colors">087792 61628</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center border border-border">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Visit Us</p>
                  <p className="font-body text-sm text-foreground leading-relaxed">
                    Shop No 4, Sancheti Heights, near Quality Hardware,
                    <br />Canada Corner, Nashik, Maharashtra 422002
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center border border-border">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Working Hours</p>
                  <p className="font-body text-sm text-foreground">Open · Closes 8 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-card border border-border p-10 lg:p-14">
              <h3 className="font-display text-2xl lg:text-3xl font-light text-foreground mb-4">
                Book a Free Consultation
              </h3>
              <p className="font-body text-sm text-muted-foreground mb-8 leading-relaxed">
                Discuss your project requirements with our design experts. Whether it's a new
                home, renovation, or commercial space — we're here to help you envision the possibilities.
              </p>

              <a
                href="tel:08779261628"
                className="group flex items-center justify-center gap-3 w-full px-8 py-5 bg-primary text-primary-foreground font-body text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300 mb-4"
              >
                Call Now — 087792 61628
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://maps.google.com/?q=Shop+No+4+Sancheti+Heights+Canada+Corner+Nashik+Maharashtra+422002"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 w-full px-8 py-5 border border-border text-foreground font-body text-xs tracking-[0.2em] uppercase hover:border-primary hover:text-primary transition-all duration-300"
              >
                Get Directions
                <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
