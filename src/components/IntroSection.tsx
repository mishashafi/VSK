import path from "path";
import React from "react";

export default function IntroSection() {
  return (
    <div className="pt-30 lg:pt-50 xl:px-50 lg:px-33 md:px-25 px-20 pb-10 lg:pb-20 flex flex-col lg:flex-row justify-center items-center gap-20 text-[#fff6e8] ">
      <div className="intro-heading flex flex-col lg:w-[60%] sm:w-[80%]">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 uppercase flex flex-col cursor-pointer">
          <span className="">crafting brand experiences</span>
          <span>
            {" "}
            at <span className="text-[#ea4195]">Storylane</span>{" "}
          </span>
          <span className="text-[#d0d5ff] ">previously</span>
          <span className="text-[#d0d5ff] ">zuddl, kissflow, mdf.</span>
        </h1>
        <div className="relative pb-20 cursor-alias">
          <span className="absolute z-10 rounded-full w-14 h-14 sm:w-17 sm:h-17 inline-block bg-[#e940a5] ">
            <svg
              viewBox="0 0 117 117"
              preserveAspectRatio="none"
              width="100%"
              height="100%"
              fill="black"
              xmlns="http://www.w3.org/2000/svg"
            ></svg>
          </span>
          <span className="absolute z-9 left-13 sm:left-15 rounded-full  w-14 h-14 sm:w-17 sm:h-17  inline-block bg-[#5738af] "></span>
          <span className="absolute z-8 left-26 sm:left-29 rounded-full  w-14 h-14 sm:w-17 sm:h-17  inline-block bg-black "></span>
          <span className="absolute z-0 left-39 sm:left-44 rounded-full  w-14 h-14 sm:w-17 sm:h-17 inline-block">
            <img
              src="https://framerusercontent.com/images/0HcUGDT5xuDQdPKZAfgBeTKoME.png?scale-down-to=512"
              alt=""
              className="w-17 h-14 rounded-full"
            />
          </span>
        </div>
      </div>
      <div className="intro flex flex-col lg:w-[40%] sm:w-[80%] ">
        <div className="intro-bitmoji pb-5">
          <div className="flex flex-row relative">
            <div className="bg-[#5738af] w-18 p-1 h-14 rounded-sm transform translate-y-1 translate-x-2.5 rotate-[-7deg]">
              <span className="text-[#d0d5ff] font-extrabold tracking-tighter text-4xl">
                YO!
              </span>
              {/* <svg
                  viewBox="0 0 89 79"
                  preserveAspectRatio="none"
                  width="100%"
                  height="100%"
                  className=" "
                  fill="[#d0d5ff]"
                >
                  <use href="#svg-627657485_1225"></use>
                </svg> */}
            </div>
            <div className="bitmoji-pic w-32 h-32 overflow-hidden rounded-full cursor-alias">
              <img
                src="https://framerusercontent.com/images/tuZ5ca1hKNQR0k5DS4KlOFVLJgg.png?scale-down-to=512"
                alt=""
              />
            </div>
            <div className="bg-[#007656] w-14 h-14 rounded-full absolute top-1 left-46">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={30}
                height={30}
                viewBox="0 0 64 64"
                className="ml-4 mt-3 animate-wave"
              >
                <path
                  fill="#fff"
                  d="M10.3 9.9c-2.2 0-3.9 1.8-3.9 4v29.4h7.8V13.9c0-2.2-1.7-4-3.9-4m21 33.4h8.3V9.8c0-2.2-1.9-4.1-4.1-4.1c-2.3 0-4.1 1.9-4.1 4.2c-.1 0-.1 33.4-.1 33.4"
                ></path>
                <path
                  fill="#1c342d"
                  d="M35.5 5.7c-.3 0-.5 0-.7.1c1.9.3 3.4 2 3.4 4v33.5h1.5V9.8c-.1-2.3-2-4.1-4.2-4.1"
                ></path>
                <path
                  fill="#fff"
                  d="M14.2 43.3h8.5V9.1c0-2.4-1.9-4.3-4.3-4.3s-4.3 1.9-4.3 4.3z"
                ></path>
                <path
                  fill="#1c342d"
                  d="M18.5 4.8c-.3 0-.5 0-.7.1c2 .4 3.5 2.1 3.5 4.3v21.3l1.5 2.1V9.1c0-2.4-1.9-4.3-4.3-4.3"
                ></path>
                <path
                  fill="#fff"
                  d="M22.8 40.5h8.5V6.3C31.3 3.9 29.4 2 27 2s-4.3 1.9-4.3 4.3z"
                ></path>
                <path
                  fill="#1c342d"
                  d="M27 2c-.3 0-.5 0-.7.1c2 .4 3.5 2.1 3.5 4.3v24.1l1.5 2.1V6.3C31.3 3.9 29.4 2 27 2M10.3 9.9c-.3 0-.5 0-.7.1c1.8.4 3.2 2 3.2 3.9v17.5l1.5 2.1V13.9c-.1-2.2-1.8-4-4-4"
                ></path>
                <path
                  fill="#fff"
                  d="M57.7 29.3c-1.6-3.1-6.6-2.9-11.7 2.7c-3.6 3.9-4.3 5.2-7.9 5.1V33s-31.7.1-31.7 2.6c0 0-1.5 11.1 1.6 18.1c4.6 10.4 26.2 12 35.3-4.9c5.3-10 16.1-16.2 14.4-19.5"
                ></path>
                <path
                  fill="#1c342d"
                  d="M57.7 29.3c-.3-.6-.7-1-1.2-1.4c.1.1.2.2.2.4c1.7 3.4-3.4 6.9-7 10.5c-2.9 2.9-5.7 5.9-7.1 9.4c-6.4 15.3-25 15.3-32.8 8.3c7.1 8 27 8.7 33.8-7.3c1.5-3.5 4.1-6.4 7.1-9.4c3.6-3.7 8.7-7.2 7-10.5m-18.6 7.8c-5.9-2.1-18.1 2-16.5 13.7c0-10.9 9.9-13.6 15.3-13.6c.7-.1 1.2-.1 1.2-.1"
                ></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="intro-para text-[#a7a9be] text-[18px]">
          I am Vishal, a brand experience designer from India with generalist
          experience in designing for marketing, branding, web, B2B Software. I
          love everything that has to do with design and consumer technology. As
          a passionate creative and also a total nerd, the balance of art and
          science that marketing design strikes is the perfect playground for
          me.
        </div>
        <div className="group intro-detail uppercase font-bold text-[#ffccde] hover:text-[#F54E26] mt-4 cursor-pointer text-xl sm:text-3xl flex flex-row items-center gap-2 relative ">
          More about me
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            viewBox="0 0 448 512"
            className="transform rotate-[45deg] absolute top-0.5 left-44 sm:left-66 fill-current group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:fill-current transition-all duration-300 sm:w-5 sm:h-5 w-3 h-3"
          >
            <path d="m34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4"></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
