"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  wordClasses?: Record<number, string>;
}

export function TextReveal({
  text,
  as = "h2",
  className = "",
  delay = 0,
  wordClasses,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");
  const Tag = motion[as];

  if (prefersReducedMotion) {
    const PlainTag = as;
    return (
      <PlainTag className={className}>
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={`inline-block mr-[0.26em] last:mr-0 ${
              wordClasses?.[index] ?? ""
            }`}
          >
            {word}
          </span>
        ))}
      </PlainTag>
    );
  }

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
        >
          <motion.span
            className={`inline-block ${wordClasses?.[index] ?? ""}`}
            variants={{
              hidden: { y: "105%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: 0.45,
                  delay: delay + index * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
