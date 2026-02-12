import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import projectBaseball from "@/assets/project-baseball.jpg";
import projectFootball from "@/assets/project-football.jpg";
import projectWarriors from "@/assets/project-warriors.jpg";
import projectSoccer from "@/assets/project-soccer.jpg";
import projectVolleyball from "@/assets/project-volleyball.jpg";

const projects = [
  { title: "Baseball", image: projectBaseball },
  { title: "Fan Football", image: projectFootball },
  { title: "Baseball", image: projectWarriors },
  { title: "Soccer Jersey", image: projectSoccer },
  { title: "Volleyball Jersey", image: projectVolleyball },
];

const RecentProjectsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 340;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-[hsl(30,50%,95%)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[hsl(220,20%,20%)]">Recent Projects</h2>
          <p className="mt-4 text-[hsl(220,10%,40%)] max-w-2xl mx-auto">
            From distributors, sports teams, clubs and brands, we create high-quality custom apparel that brings your vision to life.
          </p>
        </motion.div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="shrink-0 w-[280px] md:w-[320px] snap-center group"
              >
                <div className="rounded-2xl border-2 border-primary/30 hover:border-primary transition-colors overflow-hidden bg-[hsl(0,0%,97%)]">
                  <div className="aspect-square p-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="bg-primary py-3 px-4 text-center">
                    <span className="font-display text-primary-foreground font-semibold text-lg">
                      {project.title}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-background border border-border shadow-lg flex items-center justify-center hover:bg-muted transition-colors hidden md:flex"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-background border border-border shadow-lg flex items-center justify-center hover:bg-muted transition-colors hidden md:flex"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-10 text-center">
          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default RecentProjectsSection;
