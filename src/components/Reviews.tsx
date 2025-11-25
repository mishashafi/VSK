"use client";

import React, { useEffect, useState } from "react";
import { ReviewInfiniteCards } from "@/components/ui/review-infinite-cards";

export function Review() {
  return (
    <div className="h-[50rem] rounded-md flex flex-col antialiased items-center justify-center relative  w-screen">
      <h3 className="text-[#fff6e8] font-bold text-3xl md:text-4xl lg:text-5xl xl:text-7xl tracking-tighter uppercase relative p-10">
        kind words, big ego boost
        <div className="p-2 px-3 bg-[#007656] absolute top-17 sm:top-16 md:top-13 lg:top-10 rounded-e-full transform -translate-x-7 -translate-y-15 -rotate-[15deg]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 24 24"
            className="xl:w-[60px] xl:h-[60px] lg:w-[50px] lg:h-[50px] md:w-[40px] md:h-[40px] sm:w-30px] sm:h-[30px] w-[24px] h-[24px]"
          >
            <path
              fill="#ffccde"
              d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621c.537-.278 1.24-.375 1.929-.311c1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5a3.87 3.87 0 0 1-2.748-1.179m10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621c.537-.278 1.24-.375 1.929-.311c1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5a3.87 3.87 0 0 1-2.748-1.179"
            />
          </svg>
        </div>
      </h3>

      <div className="w-full ">
        <ReviewInfiniteCards
          items={testimonials}
          direction="left"
          speed="normal"
          className="w-full "
        />
      </div>
    </div>
  );
}

const testimonials = [
  {
    title: "Outstanding detail to attention",
    quote:
      "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness...",
    name: "Charles Dickens",
    website: "zuddl",
    position: "Associate Director and Creative Designer",
    bgColor: "#007656",
    color: "#ffffff",
    picture: "https://i.pravatar.cc/150?img=1",
  },
  {
    title: "A visionary partner in every sense",
    quote:
      "Their ability to interpret vague ideas and turn them into powerful visuals was beyond impressive.",
    name: "Amara Thompson",
    website: "pixelloop.io",
    position: "Brand Strategist",
    bgColor: "#fef9ef",
    color: "#2b2b2b",
    picture: "https://i.pravatar.cc/150?img=2",
  },
  {
    title: "Creative, efficient, and kind",
    quote:
      "The level of collaboration and empathy they bring to every project makes working together a joy.",
    name: "Liam Chen",
    website: "driftworks",
    position: "Product Design Lead",
    bgColor: "#e0fbfc",
    color: "#1e3a8a",
    picture: "https://i.pravatar.cc/150?img=3",
  },
  {
    title: "Truly next-level thinking",
    quote:
      "They not only understood our brief but elevated it with thoughtful questions and unexpected creativity.",
    name: "Sophie Patel",
    website: "neuralnest.ai",
    position: "UX Researcher",
    bgColor: "#fcd5ce",
    color: "#6a040f",
    picture: "https://i.pravatar.cc/150?img=4",
  },
  {
    title: "Design that delivers results",
    quote:
      "After the redesign, our engagement metrics jumped significantly. It's not just pretty—it performs.",
    name: "Diego Martinez",
    website: "campfirelabs",
    position: "Head of Marketing",
    bgColor: "#d8f3dc",
    color: "#1b4332",
    picture: "https://i.pravatar.cc/150?img=5",
  },
  {
    title: "Fast, flexible, fantastic",
    quote:
      "Despite tight deadlines, they maintained quality and were open to iterative feedback throughout.",
    name: "Nina Kwon",
    website: "bloomforge",
    position: "Startup Founder",
    bgColor: "#e9c46a",
    color: "#5f0f40",
    picture: "https://i.pravatar.cc/150?img=6",
  },
  {
    title: "Brings ideas to life",
    quote:
      "We had a loose concept, and they managed to create something that felt both fresh and deeply aligned.",
    name: "Marcus Lee",
    website: "nova.tech",
    position: "Creative Director",
    bgColor: "#bde0fe",
    color: "#023047",
    picture: "https://i.pravatar.cc/150?img=7",
  },
  {
    title: "Sets the bar high",
    quote:
      "You rarely come across talent that balances strategy and execution so seamlessly.",
    name: "Isabel Moreau",
    website: "atelier42",
    position: "Design Operations Manager",
    bgColor: "#faedcd",
    color: "#5f4339",
    picture: "https://i.pravatar.cc/150?img=8",
  },
  {
    title: "Pure design magic",
    quote:
      "Every interaction was intentional. Every pixel had purpose. Truly inspiring work.",
    name: "Ethan Clarke",
    website: "monarchstudio",
    position: "Senior Art Director",
    bgColor: "#ffc8dd",
    color: "#6d6875",
    picture: "https://i.pravatar.cc/150?img=9",
  },
  {
    title: "Genuine collaborators",
    quote:
      "Not just great designers—great listeners and partners who elevate your vision.",
    name: "Talia Osman",
    website: "craftandcode",
    position: "Digital Producer",
    bgColor: "#caf0f8",
    color: "#023e8a",
    picture: "https://i.pravatar.cc/150?img=10",
  },
  {
    title: "An unforgettable experience",
    quote:
      "This wasn’t just another project—it was a turning point for our brand presence.",
    name: "Ravi Iyer",
    website: "mindmesh",
    position: "VP of Product",
    bgColor: "#ede0d4",
    color: "#3d405b",
    picture: "https://i.pravatar.cc/150?img=11",
  },
];
