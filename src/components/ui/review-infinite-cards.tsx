"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const ReviewInfiniteCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    title: string;
    quote: string;
    name: string;
    website: string;
    position: string;
    bgColor: string;
    color: string;
    picture: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "70s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "90s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn("scroller relative z-9 overflow-hidden", className)}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-7 pb-10 lg:pb-0 lg:py-[4rem] ",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            className="relative w-[210px] md:w-[350px] max-w-full shrink-0 rounded-2xl border border-b-0 px-4 py-1 md:px-8 md:py-6 lg:w-[450px] hover:scale-105 transition-all duration-300 hover:-rotate-2"
            style={{ backgroundColor: item.bgColor }}
            key={item.name}
          >
            <blockquote>
              <div
                aria-hidden="true"
                className="user-select-none pointer-events-none absolute -top-0.5 -left-0.5 -z-1 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)] "
              ></div>
              <div className="relative z-20 text-xl uppercase tracking-tighter leading-[1.6] font-bold text-[#1c1c1c] ">
                {item.title}
              </div>
              <span className="relative z-20 text-sm leading-[1.6] font-normal text-neutral-800  inline-block h-[120px]">
                {item.quote}
              </span>
              <div className="relative z-20 mt-6 flex flex-row gap-2 md:gap-5 items-center cursor-pointer">
                <span className="w-[45px] h-[45px] md:w-[90px] md:h-[90px] rounded-full border-red-500 border-2 ">
                  {/* {item.picture} */}
                </span>
                <span className="flex flex-col gap-0 w-[60px] md:w-[200px]">
                  <span className="text-md font-bold text-[#1c1c1c] uppercase   ">
                    {item.name}
                  </span>
                  <span
                    className="text-md font-bold uppercase"
                    style={{ color: item.color }}
                  >
                    {item.website}
                  </span>
                  <span className="text-sm font-normal">{item.position}</span>
                </span>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
