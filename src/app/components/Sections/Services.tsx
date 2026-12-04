"use client";

import { useRef } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import CardServices1 from "../Cards/CardServices1";
import CardServices2 from "../Cards/CardServices2";
import { FadeUp } from "../Animations/FadeUp";

export default function Services() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const handleNext = () => {
    if (!carouselRef.current || !trackRef.current) return;
    const maxScroll = -(
      trackRef.current.scrollWidth - carouselRef.current.offsetWidth
    );
    animate(x, maxScroll, { type: "spring", stiffness: 260, damping: 30 });
  };

  const handlePrev = () => {
    animate(x, 0, { type: "spring", stiffness: 260, damping: 30 });
  };

  return (
    <section className="section-light-flush">
      <FadeUp className="container">
        <motion.div ref={carouselRef} className="services-carousel">
          <motion.div
            ref={trackRef}
            style={{ x }}
            drag="x"
            dragConstraints={carouselRef}
            dragElastic={0.08}
            className="services-track"
          >
            <CardServices1 onPrev={handlePrev} onNext={handleNext} />
            <CardServices2 onPrev={handlePrev} onNext={handleNext} />
          </motion.div>
        </motion.div>
      </FadeUp>
    </section>
  );
}
