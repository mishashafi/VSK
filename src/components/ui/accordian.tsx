"use client";
import { color } from "motion";
import React, { useState } from "react";

const accordingData = [
  {
    title: "visual & brand design",
    description:
      "Wireframing outlines the basic structure and layout of a design, serving as a visual guide before detailed development.",
    color: "#f54e26",
  },
  {
    title: "website design",
    description:
      "User-centered design ensures products meet the needs and preferences of the end-users, enhancing usability and satisfaction.",
    color: "#fabf29",
  },
  {
    title: "digital products",
    description:
      "Contrast in graphic design emphasizes differences, making elements stand out and improving visual hierarchy.",
    color: "#ffccde",
  },

  {
    title: `creative direction`,
    description:
      "Responsive design ensures web pages adapt to various screen sizes, providing an optimal user experience on different devices.",
    color: "#007656",
  },
];
const Accordion = ({ bgAccording, setBgAccording }: any) => {
  //   const [bgAccording, setBgAccording] = useState(null);
  //   console.log(bgAccording);

  const handleToggle = (index: any) => {
    console.log("clicked"),
      setBgAccording((prevIndex: number | null) =>
        prevIndex === index ? null : index
      );
  };

  return (
    <div className="flex gap-3 flex-col w-90 md:w-120 lg:w-90">
      {accordingData?.map((according, index) => (
        <article key={index} className="rounded">
          <div
            className={`${
              bgAccording === index ? "rounded-t-sm" : "rounded"
            } flex gap-2 cursor-pointer items-center justify-between w-full p-3`}
            onClick={() => handleToggle(index)}
          >
            <h2
              className={`text-[#a7a9be] font-[600] text-[21px] md:text-[22px] lg:text-[21px] uppercase`}
              style={{
                color: bgAccording === index ? according.color : "#a7a9be",
              }}
            >
              {according.title}
            </h2>
            <svg
              className=" fill-[#a7a9be] shrink-0 ml-8"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                y="7"
                width="16"
                height="2"
                rx="1"
                className={`transform origin-center transition duration-200 ease-out ${
                  bgAccording === index && "!rotate-180"
                }`}
              />
              <rect
                y="7"
                width="16"
                height="2"
                rx="1"
                className={`transform origin-center rotate-90 transition duration-200 ease-out ${
                  bgAccording === index && "!rotate-180"
                }`}
              />
            </svg>
          </div>
          <div
            className={`grid transition-all duration-300  overflow-hidden ease-in-out  ${
              bgAccording === index
                ? "grid-rows-[1fr] opacity-100 px-3 py-3"
                : "grid-rows-[0fr] opacity-0 px-3"
            }`}
          >
            <div className="text-[#e8e8ee] text-md overflow-hidden">
              {according.description}
            </div>
          </div>
          <div className="border border-[#a7a9be]"></div>
        </article>
      ))}
    </div>
  );
};

export default Accordion;
export { accordingData };
