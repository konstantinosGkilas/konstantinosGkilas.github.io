import { MutableRefObject, useEffect, useRef } from "react";
import { STATS } from "../../constants";
import { gsap, Linear } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const StatsSection = () => {
  const targetSection: MutableRefObject<HTMLDivElement> = useRef(null);

  useEffect(() => {
    const counters = targetSection.current.querySelectorAll(".stat-value");
    const revealTl = gsap.timeline({ defaults: { ease: Linear.easeNone } });

    revealTl.from(
      targetSection.current.querySelectorAll(".stat-card"),
      { opacity: 0, y: 30, duration: 0.5, stagger: 0.15 },
      "<"
    );

    counters.forEach((counter, index) => {
      const target = STATS[index].value;
      revealTl.from(
        counter,
        {
          textContent: 0,
          duration: 1,
          snap: { textContent: 1 },
        },
        "<0.1"
      );
    });

    const scrollTrigger = ScrollTrigger.create({
      trigger: targetSection.current,
      start: "top 80%",
      end: "center center",
      scrub: 0,
      animation: revealTl,
    });

    return () => scrollTrigger.kill();
  }, [targetSection]);

  return (
    <section
      className="w-full relative select-none section-container py-16 mb-16"
      ref={targetSection}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            className="stat-card glass-card rounded-2xl p-6 md:p-8 flex flex-col items-center text-center"
          >
            <div className="flex items-baseline">
              <span className="stat-value text-4xl md:text-5xl font-bold text-gradient">
                {stat.value}
              </span>
              {stat.suffix && (
                <span className="text-2xl md:text-3xl font-bold text-gradient">
                  {stat.suffix}
                </span>
              )}
            </div>
            <p className="mt-3 text-sm md:text-base text-gray-400 font-medium tracking-wide">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
