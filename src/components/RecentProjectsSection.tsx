import { useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import projectBaseball from "@/assets/project-baseball.jpg";
import projectFootball from "@/assets/project-football.jpg";
import projectWarriors from "@/assets/project-warriors.jpg";
import projectSoccer from "@/assets/project-soccer.jpg";
import projectVolleyball from "@/assets/project-volleyball.jpg";
import projectHockey from "@/assets/project-hockey2.jpg";
import projectBasketball from "@/assets/project-basketball2.jpg";
import projectLacrosse from "@/assets/project-lacrosse.jpg";
import projectRugby from "@/assets/project-rugby.jpg";

const projects = [
  { title: "Baseball", image: projectBaseball },
  { title: "Fan Football", image: projectFootball },
  { title: "Baseball", image: projectWarriors },
  { title: "Soccer Jersey", image: projectSoccer },
  { title: "Volleyball Jersey", image: projectVolleyball },
  { title: "Hockey Jersey", image: projectHockey },
  { title: "Basketball", image: projectBasketball },
  { title: "Lacrosse Jersey", image: projectLacrosse },
  { title: "Rugby Jersey", image: projectRugby },
];

const RecentProjectsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", slidesToScroll: 1 }, [Autoplay({ delay: 3000, stopOnInteraction: false })]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 bg-[hsl(30,50%,95%)] overflow-hidden">
      <div className="px-4">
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
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-6">
              {projects.map((project, i) => (
                <div
                  key={i}
                  className="shrink-0 w-[280px] md:w-[320px] pl-6"
                >
                  <div className="rounded-2xl border-2 border-primary/30 hover:border-primary transition-colors overflow-hidden bg-[hsl(220,15%,92%)]">
                    <div className="aspect-square p-4 bg-[hsl(220,15%,96%)]">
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
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-background border border-border shadow-lg flex items-center justify-center hover:bg-muted transition-colors hidden md:flex"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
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
