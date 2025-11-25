"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "motion/react";

export const SocialTooltip = ({
  phrases,
}: {
  phrases: {
    before: string; // Text before keyword
    keyword: React.ReactNode; // Hoverable keyword
    tooltipTitle: string;
    className: string;
    toolTipClassName: string;
  }[];
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const x = useMotionValue(0);
  const animationFrameRef = useRef<number | null>(null);

  const springConfig = { stiffness: 100, damping: 15 };
  //   const rotate = useSpring(
  //     useTransform(x, [-100, 100], [-15, 15]),
  //     springConfig
  //   );
  //   const translateX = useSpring(
  //     useTransform(x, [-100, 100], [-30, 30]),
  //     springConfig
  //   );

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
    <span className="text-center text-[#d0d5ff] text-3xl lg:text-4xl w-[70vw] font-bold flex flex-wrap justify-center uppercase items-center">
      {phrases.map((phrase, idx) => (
        <span key={idx} className="">
          {/* Static Text */}
          <span className="">{phrase.before}</span>
          {/* Hoverable Keyword */}
          <span
            className={`${phrase.className} cursor-pointer hover:rotate-0`}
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
                  style={
                    {
                      // translateX,
                      // rotate,
                    }
                  }
                  className={`${phrase.toolTipClassName}`}
                >
                  <div className="font-bold text-xl">{phrase.tooltipTitle}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </span>{" "}
        </span>
      ))}
      <span className="uppercase text-4xl text-[#d0d5ff] text-center font-bold">
        now and then.
      </span>
    </span>
  );
};
