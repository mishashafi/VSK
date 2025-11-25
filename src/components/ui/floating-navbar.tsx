"use client";
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    // icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();

  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const previous = scrollYProgress.getPrevious()!;
      const direction = current - previous;

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true); // Scroll up
        } else if (direction > 0) {
          setVisible(false); // Scroll down
        }
      }
    }
  });

  //   useMotionValueEvent(scrollYProgress, "change", (current) => {
  //     // Check if current is not undefined and is a number
  //     if (typeof current === "number") {
  //       let direction = current! - scrollYProgress.getPrevious()!;

  //       if (scrollYProgress.get() < 0.05) {
  //         setVisible(false);
  //       } else {
  //         if (direction < 0) {
  //           setVisible(true);
  //         } else {
  //           setVisible(false);
  //         }
  //       }
  //     }
  //   });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "fixed z-10 w-full navbar bg-[#1c1c1c] flex justify-between items-center gap-4 sm:gap-10 py-[0.6rem] sm:px-[8.3rem] text-white px-[3rem]",
          className
        )}
      >
        <div className="logo">
          <h1 className="text-[#f54e26] font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl cursor-pointer">
            VSK
          </h1>
        </div>
        <div className="flex gap-3 sm:gap-5 text-[#a7a9be] font-base cursor-pointer">
          {navItems.map((navItem: any, idx: number) => (
            <a key={`link=${idx}`} href={navItem.link} className={cn("")}>
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="hover:text-[#f54e26]">{navItem.name}</span>
            </a>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
