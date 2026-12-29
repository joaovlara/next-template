"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Card from "../Cards/Card";
import { FadeX } from "../Animations/FadeX";
import { FadeUp } from "../Animations/FadeUp";
import { StaggerItem, StaggerContainer } from "../Animations/Stagger";
import { HighlightsData } from "../../data/data";

export default function Highlights() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  return (
    <section className="section-light">
      <FadeX className="container mb-8">
        <h2 className="section-title">{HighlightsData.h2}</h2>
      </FadeX>

      <article className="container">
        <FadeUp className="media-banner">
          <Image
            src="/images/office-workplace-with-laptop-free-photo.jpg"
            alt="Workplace"
            fill
            className="object-cover"
          />
        </FadeUp>

        <div ref={wrapperRef} className="highlights-overlay">
          <motion.div
            drag="x"
            dragConstraints={wrapperRef}
            dragElastic={0.08}
            className="w-max mx-auto"
          >
            <StaggerContainer
              staggerDelay={0.3}
              startDelay={0.6}
              className="highlights-track"
            >
              {HighlightsData.cards.map((card) => (
                <StaggerItem key={card.id} className="highlight-item">
                  <Card variant={card.variant} className="highlight-card">
                    <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
                    <p className="text-base">{card.text}</p>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        </div>
      </article>
    </section>
  );
}
