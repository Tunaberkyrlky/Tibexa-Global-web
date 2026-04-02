"use client";

import { Children, type ReactNode } from "react";
import { motion } from "motion/react";
import { clsx } from "clsx";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** When true, each direct child animates one after another */
  stagger?: boolean;
  /** Stagger interval in seconds (default 0.1) */
  staggerInterval?: number;
  /** Animate from blur to sharp (default false) */
  blur?: boolean;
  /** Animation direction: "up" | "down" | "left" | "right" (default "up") */
  direction?: "up" | "down" | "left" | "right";
};

const directionMap = {
  up: { y: 24, x: 0 },
  down: { y: -24, x: 0 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
};

export function AnimatedSection({
  children,
  className,
  delay = 0,
  stagger = false,
  staggerInterval = 0.1,
  blur = false,
  direction = "up",
}: Props) {
  const offset = directionMap[direction];
  const blurInitial = blur ? "blur(6px)" : "blur(0px)";
  const blurFinal = "blur(0px)";

  if (stagger) {
    const items = Children.toArray(children);
    return (
      <div className={clsx(className)}>
        {items.map((child, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              x: offset.x,
              y: offset.y,
              filter: blurInitial,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              y: 0,
              filter: blurFinal,
            }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
              delay: delay + i * staggerInterval,
            }}
          >
            {child}
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        filter: blurInitial,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        filter: blurFinal,
      }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={clsx(className)}
    >
      {children}
    </motion.div>
  );
}
