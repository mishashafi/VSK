import { div } from "motion/react-client";
import React from "react";

export default function GetInTouchSection() {
  return (
    <div className="text-white overflow-x-hidden w-[59vw] m-auto text-center py-30">
      <h3 className="font-bold text-3xl md:text-4xl lg:text-6xl tracking-tighter uppercase text-[#ffccde] pt-10 ">
        let's make something great!
      </h3>
      <h2 className="group font-bold text-3xl md:text-4xl lg:text-5xl tracking-tighter uppercase text-[#f54e26] hover:text-[#fabf29] py-2 relative cursor-pointer ">
        get in touch
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={26}
          height={26}
          viewBox="0 0 448 512"
          className="transform rotate-[45deg] absolute top-3 left-55 sm:left-72 md:left-86 lg:left-114 xl:left-153 w-[20px] h-[20px] lg:w-[26px] lg:h-[26px] group-hover:hidden"
        >
          <path
            fill="#f54e26"
            d="m34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4"
          ></path>
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="70"
          height="70"
          viewBox="0 0 24 24"
          className="transform rotate-9 opacity-0 absolute top-9 left-137 fill-current group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-6 group-hover:-translate-y-6 group-hover:fill-current group-hover:block transition-all duration-700 ease-out"
        >
          <path
            fill="#fff"
            d="M20.56 3.91c.59.59.59 1.54 0 2.12l-3.89 3.89l2.12 9.19l-1.41 1.42l-3.88-7.43L9.6 17l.36 2.47l-1.07 1.06l-1.76-3.18l-3.19-1.77L5 14.5l2.5.37L11.37 11L3.94 7.09l1.42-1.41l9.19 2.12l3.89-3.89c.56-.58 1.56-.58 2.12 0"
          />
        </svg>
      </h2>
      <p className="text-[#a7a9be] text-xl py-5 w-[50vw] m-auto ">
        I'm always open to new opportunities, collaborations, and connections.
        Whether you have a project you'd like to discuss, want to share your
        work, or just say hi! Feel free to reach out.
      </p>
    </div>
  );
}
