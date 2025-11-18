"use client";
import React, { useEffect, useRef, useState } from "react";
import Accordion, { accordingData } from "./ui/accordian";

export default function ServiceSection() {
  const [bgAccording, setBgAccording] = useState<number | null>(null);
  const accordionRef = useRef<HTMLDivElement | null>(null);

  const getColor = (index: number): string => {
    return bgAccording === index || bgAccording === 3
      ? accordingData[index].color
      : "#ffffff";
  };

  useEffect(() => {
    if (!accordionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            // 👇 Automatically open the first accordion
            setBgAccording(0);
          }
        });
      },
      { threshold: [0.4] } // Trigger when 40% visible
    );

    observer.observe(accordionRef.current);

    return () => observer.disconnect();
  }, []);
  return (
    <div className="pt-40 lg:pt-50 xl:px-50 lg:px-33 md:px-25 px-20 pb-10 flex flex-col lg:flex-row justify-center items-center text-[#fff6e8]">
      {/* left side */}
      <div className="service-heading flex flex-col lg:w-[60%] sm:w-[80%] ">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-9 lg:mb-8 uppercase flex flex-col">
          <span className="">
            Deep into{" "}
            <span style={{ color: getColor(0) }}>brand experience</span>,
            <span style={{ color: getColor(1) }}> web presence</span> and{" "}
            <span style={{ color: getColor(2) }}>digital products</span>{" "}
          </span>
        </h1>
        {/* <div className="relative flex flex-row justify-between">
          <div>
            <svg
              viewBox="0 0 101 101"
              preserveAspectRatio="none"
              width="100%"
              height="100%"
            ></svg>
          </div>
          <div>
            <svg
              viewBox="0 0 258 167"
              preserveAspectRatio="none"
              width="100%"
              height="100%"
            >
              <use href="#svg-915814411_3566"></use>
            </svg>
          </div>
          <div>
            <svg
              viewBox="0 0 70 70"
              preserveAspectRatio="none"
              width="100%"
              height="100%"
            >
              <use href="#svg-1732555538_458"></use>
            </svg>
          </div>
          <div></div>
        </div> */}
      </div>
      {/* right side */}
      <div
        ref={accordionRef}
        className="service flex flex-col lg:w-[40%] sm:w-[80%] pb-40"
      >
        <Accordion bgAccording={bgAccording} setBgAccording={setBgAccording} />
      </div>
    </div>
  );
}
