"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "motion/react";

export const AnimatedTooltip = ({
  phrases,
}: {
  phrases: {
    before: string; // Text before keyword
    keyword: string; // Hoverable keyword
    tooltipTitle: string;
    tooltipDesc: string;
    color: string;
  }[];
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const x = useMotionValue(0);
  const animationFrameRef = useRef<number | null>(null);

  const springConfig = { stiffness: 100, damping: 15 };
  const rotate = useSpring(
    useTransform(x, [-100, 100], [-15, 15]),
    springConfig
  );
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-30, 30]),
    springConfig
  );

  const handleMouseMove = (event: any) => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      const halfWidth = event.target.offsetWidth / 2;
      x.set(event.nativeEvent.offsetX - halfWidth);
    });
  };

  return (
    <div className="text-center text-[#fff6e8] text-3xl font-semibold flex flex-wrap justify-center gap-x-2  w-[62vw] uppercase xl:text-6xl lg:text-5xl md:w-[80vw] md:text-4xl sm:text-3xl xs:text-2xl">
      {phrases.map((phrase, idx) => (
        <span key={idx} className="">
          {/* Static Text */}
          <span>{phrase.before}</span>
          {/* Hoverable Keyword */}
          <span
            className={`relative font-semibold cursor-pointer`}
            style={{ color: phrase.color }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onMouseMove={handleMouseMove}
          >
            {phrase.keyword}

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{
                    opacity: 1,
                    y: -10,
                    scale: 1,
                    transition: {
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                    },
                  }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  style={{
                    translateX,
                    rotate,
                  }}
                  className="absolute -top-20 left-1/2 z-50 w-max -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-4 py-2 text-xs text-white shadow-xl border border-white"
                >
                  <div className="font-bold text-sm">{phrase.tooltipTitle}</div>
                  <div className="text-[10px]">{phrase.tooltipDesc}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </span>{" "}
        </span>
      ))}
    </div>
  );
};
