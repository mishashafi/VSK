import React from "react";

export default function Footer() {
  return (
    <div className="bg-[#f54e26] py-18 px-28 flex flex-col">
      {/* upper part of footer  */}
      <div className="flex flex-col gap-10 md:gap-0 md:flex-row items-center justify-between">
        {/* upper left part */}
        <div className="w-[60vw] md:w-[15vw] text-3xl md:text-2xl lg:text-3xl text-start font-extrabold cursor-pointer">
          Vishal S Krishna
        </div>
        {/*  upper middle part */}
        <div className="w-[60vw] md:w-[45vw] flex flex-row gap-15 md:px-15">
          <div className=" font-lg flex flex-col gap-5 text-lg">
            <div className="cursor-pointer hover:text-[#ffccde]">About</div>
            <div className="cursor-pointer hover:text-[#ffccde]">Services</div>
            <div className="cursor-pointer hover:text-[#ffccde]">Work</div>
            <div className="cursor-pointer hover:text-[#ffccde]">FAQ</div>
          </div>
          <div className="font-lg flex flex-col gap-5 text-lg text-[#1c1c1c80]">
            <div className="flex flex-row gap-4">
              <p>Play</p>
              <div className="bg-[#841f06] text-[#f54e26] text-sm rounded-xs px-2 py-1 font-bold">
                Coming Soon
              </div>
            </div>
            <div className="flex flex-row gap-4">
              <p>Resources</p>
              <div className="bg-[#841f06] text-[#f54e26] text-sm rounded-xs px-2 py-1 font-bold">
                Coming Soon
              </div>
            </div>
            <div className="flex flex-row gap-4">
              <p>Shop</p>
              <div className="bg-[#841f06] text-[#f54e26] text-sm rounded-xs px-2 py-1 font-bold">
                Coming Soon
              </div>
            </div>
          </div>
        </div>
        {/* upper right part */}
        <div className="w-[60vw] md:w-[11vw] flex flex-col items-start gap-10">
          <div className="group bg-black text-[#ffccde] uppercase font-bold text-sm lg:text-md 2xl:text-lg px-2 py-1 2xl:px-4 2xl:py-3 rounded-sm relative cursor-pointer w-[140px] lg:w-[180px]">
            Get in touch
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={18}
              height={18}
              viewBox="0 0 448 512"
              className="transform rotate-[45deg] top-1 lg:top-3 left-27 lg:left-35 w-[16px] h-[16px] absolute group-hover:hidden"
            >
              <path
                fill="#ffccde"
                d="m34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="70"
              height="70"
              viewBox="0 0 24 24"
              className="transform rotate-9 opacity-0 absolute top-7 left-20 fill-current group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-6 group-hover:-translate-y-4 group-hover:fill-current group-hover:block transition-all duration-700 ease-out"
            >
              <path
                fill="#fff"
                d="M20.56 3.91c.59.59.59 1.54 0 2.12l-3.89 3.89l2.12 9.19l-1.41 1.42l-3.88-7.43L9.6 17l.36 2.47l-1.07 1.06l-1.76-3.18l-3.19-1.77L5 14.5l2.5.37L11.37 11L3.94 7.09l1.42-1.41l9.19 2.12l3.89-3.89c.56-.58 1.56-.58 2.12 0"
              />
            </svg>
          </div>
          <div className="flex flex-col justify-center items-center">
            <p className="font-bold text-md py-1">Featured in</p>
            <div className="flex flex-row p-1 gap-2 w-50 justify-center">
              <div
                className="bg-black p-2 rounded-xs relative scale-100  transition-all duration-300 hover:scale-110"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 -2 24 26"
                  className=" "
                >
                  <path
                    fill="#ffccde"
                    d="M4 0h16v8h-8zm0 8h8l8 8H4zm0 8h8v8z"
                  />
                </svg>
              </div>
              <div
                className="group bg-black p-2 rounded-xs relative scale-100  transition-all duration-300 hover:scale-110"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)",
                }}
              >
                <svg
                  width="28px"
                  height="29px"
                  viewBox="0 5 30 29"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6"
                >
                  <defs>
                    <linearGradient
                      id="linearGradient-1"
                      x1="50%"
                      y1="100%"
                      x2="50%"
                      y2="3.061617e-15%"
                    >
                      <stop stopColor="#fff6e8" offset="0%"></stop>{" "}
                      <stop stopColor="#ffccde" offset="100%"></stop>
                    </linearGradient>{" "}
                    <linearGradient
                      id="linearGradient-2"
                      x1="75.7911263%"
                      y1="0%"
                      x2="50%"
                      y2="100%"
                    >
                      <stop stopColor="#fff6e8" offset="0%"></stop>{" "}
                      <stop stopColor="#ffccde" offset="100%"></stop>
                    </linearGradient>{" "}
                    <linearGradient
                      id="linearGradient-3"
                      x1="50%"
                      y1="0%"
                      x2="50%"
                      y2="100%"
                    >
                      <stop stopColor="#fff6e8" offset="0%"></stop>{" "}
                      <stop stopColor="#ffccde" offset="100%"></stop>
                    </linearGradient>{" "}
                    <linearGradient
                      id="linearGradient-4"
                      x1="50%"
                      y1="0%"
                      x2="50%"
                      y2="100%"
                    >
                      <stop stopColor="#fff6e8" offset="0%"></stop>{" "}
                      <stop stopColor="#ffccde" offset="100%"></stop>
                    </linearGradient>{" "}
                    <linearGradient
                      id="linearGradient-5"
                      x1="67.4821749%"
                      y1="0%"
                      x2="50%"
                      y2="100%"
                    >
                      <stop stopColor="#fff6e8" offset="0%"></stop>{" "}
                      <stop stopColor="#ffccde" offset="100%"></stop>
                    </linearGradient>
                  </defs>{" "}
                  <g
                    id="Symbols"
                    stroke="none"
                    strokeWidth="1"
                    fill="none"
                    fillRule="evenodd"
                  >
                    <g
                      id="Artboard"
                      transform="translate(-10.000000, -11.000000)"
                      fillRule="nonzero"
                    >
                      <g
                        id="Group-4-Copy-2"
                        transform="translate(10.000000, 11.000000)"
                      >
                        <g id="Group-4-Copy">
                          <g id="Group-3">
                            <g id="Group-2">
                              <g
                                id="Group"
                                transform="translate(0.000000, 3.965517)"
                              >
                                <polygon
                                  id="Path-2-Copy"
                                  fill="url(#linearGradient-1)"
                                  points="15.4503906 6.09454494 24.7074219 6.61948524 28 13.8143019 12.983147 13.8143019"
                                ></polygon>{" "}
                                <polyline
                                  id="Path-3"
                                  fill="url(#linearGradient-2)"
                                  points="18.6441406 0.179344682 15.2 6.09454494 5.6 24.3781798 20.4691451 24.3781798 24.7074219 6.61948524"
                                ></polyline>{" "}
                                <polygon
                                  id="Path-2"
                                  fill="url(#linearGradient-3)"
                                  points="0.278515625 16.7726956 16.7097656 16.7726956 20.4915735 24.3781798 3.81015625 24.3781798"
                                ></polygon>{" "}
                                <ellipse
                                  id="Path"
                                  fill="black"
                                  cx="20"
                                  cy="8.93866591"
                                  rx="1.6"
                                  ry="1.62521198"
                                ></ellipse>
                              </g>{" "}
                              <polygon
                                id="Path-4"
                                fill="url(#linearGradient-4)"
                                points="17.4799284 6.21998644 14.245614 3.0383241 13.8849082 0.671669062 18.2834348 4.81653099"
                              ></polygon>{" "}
                              <polygon
                                id="Path-4-Copy"
                                fill="url(#linearGradient-5)"
                                points="16.4448773 7.97355906 13.2631579 4.52539306 13.2631579 1.48706897 17.4799284 6.21998644"
                              ></polygon>
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
              <div
                className="group bg-black p-2 rounded-xs relative scale-100  transition-all duration-300 hover:scale-110"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)",
                }}
              >
                <svg
                  viewBox="0 0 37 24"
                  fill="#ffccde"
                  width="22"
                  height="22"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0 10.7309C0 9.97793 0.311832 9.25855 0.861381 8.74377L8.12411 1.94056C9.69479 0.469254 12.1377 0.469257 13.7084 1.94056L20.9711 8.74377C21.5206 9.25855 21.8325 9.97792 21.8325 10.7309V19.5934C21.8325 21.849 20.0039 23.6776 17.7483 23.6776H4.0842C1.82856 23.6776 0 21.849 0 19.5934V10.7309ZM6.80701 20.9548C7.55889 20.9548 8.16841 20.3452 8.16841 19.5934C8.16841 18.8415 7.55889 18.232 6.80701 18.232H4.0842C3.33232 18.232 2.7228 18.8415 2.7228 19.5934C2.7228 20.3452 3.33232 20.9548 4.0842 20.9548H6.80701ZM24.5553 19.5934V10.9658L36.855 10.9658V19.5934C36.855 21.849 35.0264 23.6776 32.7708 23.6776H23.1944C24.0489 22.5399 24.5553 21.1258 24.5553 19.5934ZM35.459 8.24296L24.4193 8.24296L20.4189 4.49569L23.1466 1.94056C24.7173 0.469254 27.1602 0.469257 28.7309 1.94056L35.459 8.24296Z"
                    fill="#ffccde"
                  ></path>
                </svg>
              </div>
              <div
                className="group bg-black p-2 rounded-xs relative scale-100  transition-all duration-300 hover:scale-110"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 37 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM19.8933 23.827C20.5243 25.9071 19.5567 27.2939 18.0002 27.2939C16.4436 27.2939 15.476 25.9071 16.1071 23.827L17.7057 18.4532L13.9615 22.5269C12.5312 24.1303 10.8484 24.0003 10.0912 22.6135C9.29185 21.1834 10.007 19.6666 12.0684 19.1899L17.3691 17.8898L12.0684 16.5897C10.007 16.113 9.29185 14.5962 10.0912 13.1661C10.8484 11.7793 12.5312 11.6493 13.9615 13.2528L17.7057 17.3698L16.1071 11.9527C15.476 9.87253 16.4436 8.48575 18.0002 8.48575C19.5567 8.48575 20.5243 9.87253 19.8933 11.9527L18.2947 17.3698L22.0388 13.2528C23.4692 11.6493 25.1519 11.7793 25.9092 13.1661C26.7085 14.5962 25.9933 16.113 23.9319 16.5897L18.5891 17.8898L23.9319 19.1899C25.9933 19.6666 26.7085 21.1834 25.9092 22.6135C25.1519 24.0003 23.4692 24.1303 22.0388 22.5269L18.2947 18.4532L19.8933 23.827Z"
                    fill="#ffccde"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border border-[#d2421e] my-10"></div>
      {/* lower part of footer */}
      <div className="flex flex-col md:flex-row justify-between gap-10">
        {/* lower left part */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-row items-center gap-4">
            <img
              src="https://framerusercontent.com/images/ASPOu8QEeADf5AbZ6uHMea455c.png"
              alt=""
              className="w-20 cursor-pointer animate-spin-slow"
            />
            <div className="group flex flex-col cursor-pointer relative">
              <h4 className="font-bold uppercase text-xl flex flex-row items-center gap-1">
                Built with
                <p className="group-hover:text-[white]">framer</p>
              </h4>
              <div className="absolute p-1 rounded-full top-2 left-53 transform scale-75 opacity-0 transition-all duration-500 ease-in-out group-hover:-top-1 group-hover:left-51 group-hover:opacity-100 group-hover:scale-100 bg-black/0 group-hover:bg-black/100 group-hover:p-2 ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="0"
                  height="0"
                  viewBox="0 0 24 24"
                  className="transition-all duration-500 group-hover:w-[22px] group-hover:h-[22px]"
                >
                  <path fill="#fff" d="M4 0h16v8h-8zm0 8h8l8 8H4zm0 8h8v8z" />
                </svg>
              </div>
              <p className="font-bold uppercase text-xl text-[#841f06] flex flex-row items-center gap-1">
                0 code{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={15}
                  height={15}
                  viewBox="0 0 256 256"
                >
                  <path
                    fill="#841f06"
                    d="M240 128a15.85 15.85 0 0 1-4.67 11.28l-96.05 96.06a16 16 0 0 1-22.56 0l-96-96.06a16 16 0 0 1 0-22.56l96.05-96.06a16 16 0 0 1 22.56 0l96.05 96.06A15.85 15.85 0 0 1 240 128"
                  ></path>
                </svg>{" "}
                100% design
              </p>
            </div>
          </div>
          <div className="text-sm flex flex-col gap-0">
            <p className="text=[#1c1c1ccc] opacity-40">
              Formula and Neue Montreal are used under the terms of free license
              for personal use.
            </p>
            <p className="text-[#1c1c1c] underline hover:text-[#fabf29] cursor-pointer opacity-70">
              Copyright © Pangram Pangram® Foundry
            </p>
          </div>
          <div className="flex flex-col gap-3 text-semibold">
            <div className="text-[17px]">
              Its Tuesday, 11:19 AM here in India. ✱ On the main hustle!
            </div>
            <div className="flex flex-row">
              <p>Copyright & stuff...</p>
              <ul className="flex flex-row ml-4 list-disc list-inside gap-4">
                <li className="flex flex-row items-center gap-1">
                  From Madrass with{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className="animate-beat"
                  >
                    <path
                      fill="#ffccde"
                      d="M20.205 4.791a5.94 5.94 0 0 0-4.209-1.754A5.9 5.9 0 0 0 12 4.595a5.9 5.9 0 0 0-3.996-1.558a5.94 5.94 0 0 0-4.213 1.758c-2.353 2.363-2.352 6.059.002 8.412L12 21.414l8.207-8.207c2.354-2.353 2.355-6.049-.002-8.416"
                    />
                  </svg>
                </li>
                <li className="text-[#1c1c1c80] cursor-pointer">Terms</li>
                <li className="text-[#1c1c1c80] cursor-pointer">
                  Privacy Pilicy
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* lower right part */}
        <div className="flex flex-col gap-2 items-start md:items-end">
          <div className="group bg-white h-18 rounded-sm w-35 relative">
            <div className="absolute top-1 left-1 flex flex-col border-3 rounded-sm border-black w-33 h-16 p-1 ">
              <div className="flex flex-col leading-tight">
                <span className="text-orange-600 font-extrabold text-2xl tracking-tighter  -mt-1">
                  Orange
                </span>
                <span className="text-black font-extrabold text-xl tracking-tighter -mt-1">
                  Soda club
                </span>
              </div>
            </div>
            <div className="absolute border-2 border-black bg-[#f54e26] rounded-full p-1 top-2 left-25 transition-all duration-500 group-hover:-translate-y-1 "></div>
            <div className="absolute border-2 border-black bg-[#f54e26] rounded-full p-[2px] top-6 left-26.5 transition-all duration-500 group-hover:-translate-y-0.5  "></div>
            <div className="absolute border-2 border-black bg-[#f54e26] rounded-full p-[3px] top-6 left-30 transition-all duration-500 group-hover:-translate-y-1 z-10 "></div>
            <svg
              className="absolute z-0 rounded-full -top-2.5 left-28 transition-all duration-500 rotate-20 group-hover:-translate-y-3 group-hover:rotate-10 "
              xmlns="http://www.w3.org/2000/svg"
              width="45"
              height="45"
              viewBox="0 0 256 256"
            >
              <circle cx="128" cy="128" r="104" fill="#f54e26" />
              <path
                fill="black"
                d="M173.19 155c-9.92 17.16-26.39 27-45.19 27s-35.27-9.84-45.19-27a6 6 0 0 1 10.38-6c7.84 13.54 20.2 21 34.81 21s27-7.46 34.81-21a6 6 0 1 1 10.38 6M230 128A102 102 0 1 1 128 26a102.12 102.12 0 0 1 102 102m-12 0a90 90 0 1 0-90 90a90.1 90.1 0 0 0 90-90M92 118a10 10 0 1 0-10-10a10 10 0 0 0 10 10m72-20a10 10 0 1 0 10 10a10 10 0 0 0-10-10"
              />
            </svg>
          </div>
          <p className="text-md">
            Subscribe and be the first to know what's brewing!
          </p>
          <div className="flex flex-row gap-2">
            <input
              type="text"
              name=""
              id=""
              placeholder="Enter your email address"
              className="px-4 py-2 rounded-md focus:outline-none bg-white w-65 text-sm"
            />
            <button className="bg-black rounded-md text-[#ffccde] px-3 py-3 font-bold text-sm cursor-pointer">
              Subscribe
            </button>
          </div>
          <div className="flex flex-row gap-6 mt-4">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                viewBox="0 0 24 24"
                className="transition-all duration-200 ease-in-out scale-100 hover:scale-120 cursor-pointer"
              >
                <path
                  fill="currentColor"
                  d="M13.028 2c1.125.003 1.696.009 2.189.023l.194.007c.224.008.445.018.712.03c1.064.05 1.79.218 2.427.465c.66.254 1.216.598 1.772 1.153a4.9 4.9 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428c.012.266.022.487.03.712l.006.194c.015.492.021 1.063.023 2.188l.001.746v1.31a79 79 0 0 1-.023 2.188l-.006.194c-.008.225-.018.446-.03.712c-.05 1.065-.22 1.79-.466 2.428a4.9 4.9 0 0 1-1.153 1.772a4.9 4.9 0 0 1-1.772 1.153c-.637.247-1.363.415-2.427.465l-.712.03l-.194.006c-.493.014-1.064.021-2.189.023l-.746.001h-1.309a78 78 0 0 1-2.189-.023l-.194-.006a63 63 0 0 1-.712-.031c-1.064-.05-1.79-.218-2.428-.465a4.9 4.9 0 0 1-1.771-1.153a4.9 4.9 0 0 1-1.154-1.772c-.247-.637-.415-1.363-.465-2.428l-.03-.712l-.005-.194A79 79 0 0 1 2 13.028v-2.056a79 79 0 0 1 .022-2.188l.007-.194c.008-.225.018-.446.03-.712c.05-1.065.218-1.79.465-2.428A4.9 4.9 0 0 1 3.68 3.678a4.9 4.9 0 0 1 1.77-1.153c.638-.247 1.363-.415 2.428-.465c.266-.012.488-.022.712-.03l.194-.006a79 79 0 0 1 2.188-.023zM12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10m0 2a3 3 0 1 1 .001 6a3 3 0 0 1 0-6m5.25-3.5a1.25 1.25 0 0 0 0 2.5a1.25 1.25 0 0 0 0-2.5"
                />
              </svg>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="33"
                height="33"
                viewBox="0 0 24 24"
                className="transition-all duration-200 ease-in-out scale-100 hover:scale-120 cursor-pointer"
              >
                <path
                  fill="currentColor"
                  d="M19.707 3H4.347a1.3 1.3 0 0 0-1.306 1.306v15.388c0 .696.58 1.306 1.306 1.306h15.3a1.3 1.3 0 0 0 1.307-1.306V4.277C21.013 3.581 20.432 3 19.707 3M8.354 18.3H5.713V9.735h2.642zM7.019 8.545a1.53 1.53 0 0 1-1.538-1.539c0-.841.696-1.538 1.538-1.538s1.54.697 1.54 1.538s-.64 1.54-1.54 1.54M18.371 18.3h-2.642v-4.152c0-.987-.029-2.293-1.393-2.293c-1.394 0-1.597 1.103-1.597 2.206V18.3h-2.642V9.735h2.584v1.19h.029c.377-.696 1.22-1.393 2.526-1.393c2.7 0 3.193 1.742 3.193 4.123V18.3z"
                />
              </svg>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                className="transition-all duration-200 ease-in-out scale-100 hover:scale-120 cursor-pointer"
              >
                <path
                  fill="currentColor"
                  d="M22.213 5.656a8.4 8.4 0 0 1-2.402.658A4.2 4.2 0 0 0 21.649 4c-.82.488-1.719.83-2.655 1.015a4.182 4.182 0 0 0-7.126 3.814a11.87 11.87 0 0 1-8.621-4.37a4.17 4.17 0 0 0-.566 2.103c0 1.45.739 2.731 1.86 3.481a4.2 4.2 0 0 1-1.894-.523v.051a4.185 4.185 0 0 0 3.355 4.102a4.2 4.2 0 0 1-1.89.072A4.185 4.185 0 0 0 8.02 16.65a8.4 8.4 0 0 1-6.192 1.732a11.83 11.83 0 0 0 6.41 1.88c7.694 0 11.9-6.373 11.9-11.9q0-.271-.012-.541a8.5 8.5 0 0 0 2.086-2.164"
                />
              </svg>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                className="transition-all duration-200 ease-in-out scale-100 hover:scale-120 cursor-pointer"
              >
                <path
                  fill="currentColor"
                  d="M7.443 5.35c.639 0 1.23.05 1.77.198c.541.099.984.297 1.377.544q.591.371.885 1.039c.197.445.296.99.296 1.583c0 .693-.148 1.286-.492 1.731c-.295.446-.787.841-1.377 1.138c.836.248 1.475.693 1.869 1.286s.639 1.336.639 2.177c0 .693-.148 1.286-.394 1.781c-.245.495-.639.94-1.082 1.237a5.1 5.1 0 0 1-1.573.692c-.59.149-1.18.248-1.77.248H1V5.35zm-.394 5.54c.541 0 .984-.148 1.328-.395s.492-.693.492-1.237c0-.297-.05-.594-.148-.791s-.246-.347-.442-.495a2.4 2.4 0 0 0-.64-.247c-.246-.05-.491-.05-.787-.05H4v3.216zm.148 5.838c.295 0 .59-.05.836-.099c.246-.05.492-.148.688-.297a1.8 1.8 0 0 0 .492-.544c.098-.247.197-.544.197-.89c0-.693-.197-1.188-.59-1.534c-.394-.297-.935-.445-1.574-.445H4v3.81zm9.492-.05q.59.594 1.77.594c.541 0 1.033-.148 1.426-.395q.591-.446.738-.891h2.41c-.394 1.187-.984 2.028-1.77 2.572c-.788.495-1.722.792-2.853.792a5.8 5.8 0 0 1-2.115-.396a3.9 3.9 0 0 1-1.574-1.088a3.9 3.9 0 0 1-.983-1.633c-.246-.643-.345-1.335-.345-2.127c0-.742.099-1.434.345-2.078a5.3 5.3 0 0 1 1.033-1.682c.442-.445.983-.84 1.573-1.088a5.5 5.5 0 0 1 2.066-.396c.836 0 1.574.149 2.213.495c.64.346 1.131.742 1.524 1.336c.394.544.69 1.187.886 1.88c.098.692.147 1.385.098 2.176H16c0 .792.295 1.534.689 1.93m3.098-5.194c-.344-.346-.885-.544-1.525-.544a2.34 2.34 0 0 0-1.082.247c-.295.149-.491.347-.688.545a1.3 1.3 0 0 0-.344.692c-.05.248-.099.445-.099.643h4.426c-.098-.742-.344-1.236-.688-1.583M15.459 6.29h5.508v1.336H15.46z"
                />
              </svg>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 48 48"
                className="transition-all duration-200 ease-in-out scale-100 hover:scale-120 cursor-pointer"
              >
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M24.012.5C36.985.506 47.5 11.025 47.5 24c0 12.967-10.503 23.482-23.466 23.5h-.068a23.42 23.42 0 0 1-16.48-6.782a2 2 0 0 1-.203-.203A23.42 23.42 0 0 1 .5 23.94C.533 10.994 11.033.509 23.984.5M4.583 25.798A19.4 19.4 0 0 0 8.87 36.302l12.302-12.301l-4.21-4.21c-3.541 3.08-7.863 5.32-12.38 6.007m9.542-8.843c-2.844 2.42-6.155 4.127-9.494 4.775A19.4 19.4 0 0 1 8.87 11.7zm5.665.007l4.21 4.21L36.303 8.87a19.4 19.4 0 0 0-10.505-4.288c-.687 4.517-2.927 8.84-6.008 12.38m1.94-12.331c-.648 3.339-2.355 6.651-4.776 9.495L11.698 8.87A19.4 19.4 0 0 1 21.73 4.63m17.401 7.067A19.4 19.4 0 0 1 43.418 22.2c-4.518.686-8.84 2.926-12.382 6.007L26.828 24zM24 26.83l4.207 4.208c-3.081 3.54-5.32 7.863-6.007 12.38a19.4 19.4 0 0 1-10.501-4.286zm12.301 12.302l-5.258-5.258c-2.42 2.844-4.128 6.157-4.776 9.496a19.4 19.4 0 0 0 10.034-4.238m-2.43-8.087l5.259 5.259a19.4 19.4 0 0 0 4.24-10.034c-3.34.647-6.653 2.354-9.498 4.775"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
