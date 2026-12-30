"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type PopInProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  rotate?: number;
  y?: number;
  hover?: boolean;
  amount?: number;
};

/**
 * Spring-driven "pop up" entrance used on every paper element.
 * Settles into a slightly tilted scrapbook position.
 */
export function PopIn({
  children,
  className,
  style,
  delay = 0,
  rotate = 0,
  y = 26,
  hover = false,
  amount = 0.18,
}: PopInProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.82, y, rotate: rotate - 4 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate }}
      viewport={{ once: true, amount }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 17,
        mass: 0.9,
        delay,
      }}
      whileHover={
        hover
          ? {
              scale: 1.025,
              y: -5,
              rotate: rotate + (rotate >= 0 ? 1.4 : -1.4),
              transition: { type: "spring", stiffness: 320, damping: 18 },
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
