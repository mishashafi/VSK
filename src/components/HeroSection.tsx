"use client";
import React from "react";
import { useEffect, useState } from "react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
const phrases = [
  {
    before: "Hooked by ",
    keyword: "visuals,",
    tooltipTitle: "Visual Artist",
    tooltipDesc: "Obsessed with design and visual storytelling.",
    color: "#fabf29",
  },
  {
    before: "fascinated by ",
    keyword: "technology,",
    tooltipTitle: "Tech Explorer",
    tooltipDesc: "Loves diving into new technologies.",
    color: "#007656",
  },
  {
    before: "fuelled by ",
    keyword: "Craftsmanship",
    tooltipTitle: "Craftsman",
    tooltipDesc: "Driven by precision and design thinking.",
    color: "#ffccde",
  },
  {
    before: "and meaningful ",
    keyword: "aesthetics.",
    tooltipTitle: "Craftsman",
    tooltipDesc: "Driven by precision and design thinking.",
    color: "#f54e26",
  },
];

const testimonials = [
  {
    title: "Desk Decorator",
  },
  {
    title: "Rectangle Artist",
  },
  {
    title: "Technician Enthisiast",
  },
  {
    title: "Brand Connoisseur",
  },
  {
    title: "Cable Tamer",
  },
  {
    title: "Rep Counter",
  },
  {
    title: "Apple Aficionado",
  },
];

export function HeroSection() {
  return (
    <div className="flex flex-col items-center justify-center w-full pt-35">
      <div className="mb-60">
        <AnimatedTooltip phrases={phrases} />
      </div>
      <div className="w-full relative overflow-x-clip pb-60 ">
        <div className="bg-[#2e2e2e] p-6 md:p-7 lg:p-14 border-2 transform translate-y-2 rotate-[7deg] absolute left-[-20px] right-[-25px]"></div>
        <div className="bg-[#f54e26] p-2 md:p-4 border-2 transform translate-y-2 rotate-[-4deg] absolute left-[-20px] right-[-25px] lg:p-6 ">
          <div className="  flex flex-col  items-center justify-center relative overflow-hidden">
            <InfiniteMovingCards
              items={testimonials}
              direction="left"
              speed="slow"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
