import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import residentialImg from "@/assets/residential-project.jpg";
import commercialImg from "@/assets/commercial-space.jpg";
import detailImg from "@/assets/architectural-detail.jpg";
import interiorImg from "@/assets/interior-showcase.jpg";

const projects = [
  { img: residentialImg, title: "Modern Villa", category: "Residential", size: "large" },
  { img: commercialImg, title: "Executive Office", category: "Commercial", size: "small" },
  { img: detailImg, title: "Structural Detail", category: "Architecture", size: "small" },
  { img: interiorImg, title: "Luxury Living Room", category: "Interior Design", size: "large" },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 lg:py-36 bg-gradient-section" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="line-gold" />
              <span className="font-body text-[10px] tracking-[0.35em] uppercase text-primary">
                Our Work
              </span>
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-light text-foreground">
              Featured <span className="italic text-gradient-gold font-medium">Projects</span>
            </h2>
          </div>
          <p className="font-body text-sm text-muted-foreground max-w-sm mt-4 lg:mt-0">
            A curated selection of residential and commercial spaces we've brought to life across Nashik.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className={`group relative overflow-hidden cursor-pointer ${
                project.size === "large" ? "md:row-span-1" : ""
              }`}
            >
              <div className={`overflow-hidden ${project.size === "large" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-1">
                      {project.category}
                    </p>
                    <h3 className="font-display text-2xl text-foreground">{project.title}</h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
