import React from "react";
import { SocialTooltip } from "./ui/social-tooltip";

const phrases = [
  {
    before: "I am most active on",
    keyword: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={65}
        height={65}
        viewBox="0 0 256 256"
        className="w-[50px] h-[50px] lg:w-[65px] lg:h-[65px] md"
      >
        <g fill="none">
          <rect width={256} height={256} fill="#fff" rx={60}></rect>
          <rect width={256} height={256} fill="#1d9bf0" rx={60}></rect>
          <path
            fill="#fff"
            d="M199.572 91.411c.11 1.587.11 3.174.11 4.776c0 48.797-37.148 105.075-105.075 105.075v-.03A104.54 104.54 0 0 1 38 184.677q4.379.525 8.79.533a74.15 74.15 0 0 0 45.865-15.839a36.98 36.98 0 0 1-34.501-25.645a36.8 36.8 0 0 0 16.672-.636c-17.228-3.481-29.623-18.618-29.623-36.198v-.468a36.7 36.7 0 0 0 16.76 4.622c-16.226-10.845-21.228-32.432-11.43-49.31a104.8 104.8 0 0 0 76.111 38.582a36.95 36.95 0 0 1 10.683-35.283c14.874-13.982 38.267-13.265 52.249 1.601a74.1 74.1 0 0 0 23.451-8.965a37.06 37.06 0 0 1-16.234 20.424A73.5 73.5 0 0 0 218 72.282a75 75 0 0 1-18.428 19.13"
          ></path>
        </g>
      </svg>
    ),
    tooltipTitle: "for all the e-lafda",
    className: "inline-block align-middle transform -rotate-8 ",
    toolTipClassName:
      "absolute -top-20 left-1/2 z-50 w-max -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#f54e26] px-4 py-2 text-[#fff6e8] shadow-xl",
  },
  {
    before: "and",
    keyword: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={65}
        height={65}
        viewBox="0 0 256 256"
        className="w-[50px] h-[50px] lg:w-[65px] lg:h-[65px] md"
      >
        <g fill="none">
          <rect width={256} height={256} fill="#fff" rx={60}></rect>
          <rect width={256} height={256} fill="#0a66c2" rx={60}></rect>
          <path
            fill="#fff"
            d="M184.715 217.685h29.27a4 4 0 0 0 4-3.999l.015-61.842c0-32.323-6.965-57.168-44.738-57.168c-14.359-.534-27.9 6.868-35.207 19.228a.32.32 0 0 1-.595-.161V101.66a4 4 0 0 0-4-4h-27.777a4 4 0 0 0-4 4v112.02a4 4 0 0 0 4 4h29.268a4 4 0 0 0 4-4v-55.373c0-15.657 2.97-30.82 22.381-30.82c19.135 0 19.383 17.916 19.383 31.834v54.364a4 4 0 0 0 4 4M38 59.628c0 11.864 9.767 21.626 21.632 21.626c11.862-.001 21.623-9.769 21.623-21.631C81.253 47.761 71.491 38 59.628 38C47.762 38 38 47.763 38 59.627m6.959 158.058h29.307a4 4 0 0 0 4-4V101.66a4 4 0 0 0-4-4H44.959a4 4 0 0 0-4 4v112.025a4 4 0 0 0 4 4"
          ></path>
        </g>
      </svg>
    ),
    tooltipTitle: "Serious me",
    className: "inline-block align-middle transform rotate-8 ",
    toolTipClassName:
      "absolute -top-20 left-1/2 z-50 w-max -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#f54e26]  px-4 py-2 text-[#fff6e8] shadow-xl",
  },
  {
    before: "when i'm not posting, scrolling desk setups on",
    keyword: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={65}
        height={65}
        viewBox="0 0 256 256"
        className="w-[50px] h-[50px] lg:w-[65px] lg:h-[65px] md"
      >
        <g fill="none">
          <rect
            width={256}
            height={256}
            fill="url(#SVGWRUqebek)"
            rx={60}
          ></rect>
          <rect
            width={256}
            height={256}
            fill="url(#SVGfkNpldMH)"
            rx={60}
          ></rect>
          <path
            fill="#fff"
            d="M128.009 28c-27.158 0-30.567.119-41.233.604c-10.646.488-17.913 2.173-24.271 4.646c-6.578 2.554-12.157 5.971-17.715 11.531c-5.563 5.559-8.98 11.138-11.542 17.713c-2.48 6.36-4.167 13.63-4.646 24.271c-.477 10.667-.602 14.077-.602 41.236s.12 30.557.604 41.223c.49 10.646 2.175 17.913 4.646 24.271c2.556 6.578 5.973 12.157 11.533 17.715c5.557 5.563 11.136 8.988 17.709 11.542c6.363 2.473 13.631 4.158 24.275 4.646c10.667.485 14.073.604 41.23.604c27.161 0 30.559-.119 41.225-.604c10.646-.488 17.921-2.173 24.284-4.646c6.575-2.554 12.146-5.979 17.702-11.542c5.563-5.558 8.979-11.137 11.542-17.712c2.458-6.361 4.146-13.63 4.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604zm-8.971 18.021c2.663-.004 5.634 0 8.971 0c26.701 0 29.865.096 40.409.575c9.75.446 15.042 2.075 18.567 3.444c4.667 1.812 7.994 3.979 11.492 7.48c3.5 3.5 5.666 6.833 7.483 11.5c1.369 3.52 3 8.812 3.444 18.562c.479 10.542.583 13.708.583 40.396s-.104 29.855-.583 40.396c-.446 9.75-2.075 15.042-3.444 18.563c-1.812 4.667-3.983 7.99-7.483 11.488c-3.5 3.5-6.823 5.666-11.492 7.479c-3.521 1.375-8.817 3-18.567 3.446c-10.542.479-13.708.583-40.409.583c-26.702 0-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413s.096-29.854.575-40.396c.446-9.75 2.075-15.042 3.444-18.567c1.813-4.667 3.983-8 7.484-11.5s6.833-5.667 11.5-7.483c3.525-1.375 8.819-3 18.569-3.448c9.225-.417 12.8-.542 31.437-.563zm62.351 16.604c-6.625 0-12 5.37-12 11.996c0 6.625 5.375 12 12 12s12-5.375 12-12s-5.375-12-12-12zm-53.38 14.021c-28.36 0-51.354 22.994-51.354 51.355s22.994 51.344 51.354 51.344c28.361 0 51.347-22.983 51.347-51.344c0-28.36-22.988-51.355-51.349-51.355zm0 18.021c18.409 0 33.334 14.923 33.334 33.334c0 18.409-14.925 33.334-33.334 33.334s-33.333-14.925-33.333-33.334c0-18.411 14.923-33.334 33.333-33.334"
          ></path>
          <defs>
            <radialGradient
              id="SVGWRUqebek"
              cx={0}
              cy={0}
              r={1}
              gradientTransform="matrix(0 -253.715 235.975 0 68 275.717)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#fd5"></stop>
              <stop offset={0.1} stopColor="#fd5"></stop>
              <stop offset={0.5} stopColor="#ff543e"></stop>
              <stop offset={1} stopColor="#c837ab"></stop>
            </radialGradient>
            <radialGradient
              id="SVGfkNpldMH"
              cx={0}
              cy={0}
              r={1}
              gradientTransform="matrix(22.25952 111.2061 -458.39518 91.75449 -42.881 18.441)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#3771c8"></stop>
              <stop offset={0.128} stopColor="#3771c8"></stop>
              <stop offset={1} stopColor="#60f" stopOpacity={0}></stop>
            </radialGradient>
          </defs>
        </g>
      </svg>
    ),
    tooltipTitle: "setup flex",
    className: "inline-block align-middle transform -rotate-8",
    toolTipClassName:
      "absolute left-full top-1/2 -translate-y-1/2 ml-4 z-50 w-max whitespace-nowrap rounded-lg bg-[#f54e26] px-4 py-2 text-[#fff6e8] shadow-xl",
  },

  {
    before: "i do rare upload projects with imposter syndrome on",
    keyword: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={70}
        height={70}
        viewBox="0 0 24 24"
        className="w-[50px] h-[50px] lg:w-[65px] lg:h-[65px] md"
      >
        <path
          fill="#005cff"
          fillRule="evenodd"
          d="M5 1a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4V5a4 4 0 0 0-4-4zm9.046 5.886V8.25h4.431V6.886zm2.045 2.387c-1.182 0-2.13.465-2.778 1.225c-.642.753-.972 1.773-.972 2.866c0 .992.46 1.928 1.146 2.61c.685.684 1.62 1.14 2.604 1.14c.994 0 2.007-.293 2.858-.795l-1.018-1.775a3.6 3.6 0 0 1-1.84.524c-.621 0-1.196-.437-1.5-1.023H19.5v-1.022c0-1.904-1.293-3.75-3.41-3.75Zm-1.907 3.068h3.518c-.207-.78-.756-1.364-1.611-1.364c-.938 0-1.644.472-1.907 1.364M8.42 7.227H4.5v9.546h4.602a2.898 2.898 0 0 0 1.807-5.163A2.898 2.898 0 0 0 8.42 7.228Zm-1.875 7.841v-2.386h2.216a1.193 1.193 0 1 1 0 2.386zm1.535-3.75a1.193 1.193 0 1 0 0-2.386H6.545v2.386z"
          clipRule="evenodd"
        ></path>
      </svg>
    ),
    tooltipTitle: "welcome to my jurassic park",
    className: "inline-block align-middle transform -rotate-8 ",
    toolTipClassName:
      "absolute left-full top-1/2 -translate-y-1/2 ml-4 z-50 w-max whitespace-wrap rounded-lg bg-[#f54e26] px-4 py-2 text-[#fff6e8] shadow-xl",
  },
  {
    before: "and",
    keyword: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        className="w-[30px] h-[30px] lg:w-[48px] lg:h-[48px]"
      >
        <path
          fill="#a41d52"
          fillRule="evenodd"
          d="M24.012.5C36.985.506 47.5 11.025 47.5 24c0 12.967-10.503 23.482-23.466 23.5h-.068a23.42 23.42 0 0 1-16.48-6.782a2 2 0 0 1-.203-.203A23.42 23.42 0 0 1 .5 23.94C.533 10.994 11.033.509 23.984.5M4.583 25.798A19.4 19.4 0 0 0 8.87 36.302l12.302-12.301l-4.21-4.21c-3.541 3.08-7.863 5.32-12.38 6.007m9.542-8.843c-2.844 2.42-6.155 4.127-9.494 4.775A19.4 19.4 0 0 1 8.87 11.7zm5.665.007l4.21 4.21L36.303 8.87a19.4 19.4 0 0 0-10.505-4.288c-.687 4.517-2.927 8.84-6.008 12.38m1.94-12.331c-.648 3.339-2.355 6.651-4.776 9.495L11.698 8.87A19.4 19.4 0 0 1 21.73 4.63m17.401 7.067A19.4 19.4 0 0 1 43.418 22.2c-4.518.686-8.84 2.926-12.382 6.007L26.828 24zM24 26.83l4.207 4.208c-3.081 3.54-5.32 7.863-6.007 12.38a19.4 19.4 0 0 1-10.501-4.286zm12.301 12.302l-5.258-5.258c-2.42 2.844-4.128 6.157-4.776 9.496a19.4 19.4 0 0 0 10.034-4.238m-2.43-8.087l5.259 5.259a19.4 19.4 0 0 0 4.24-10.034c-3.34.647-6.653 2.354-9.498 4.775"
          clipRule="evenodd"
        />
      </svg>
    ),
    tooltipTitle: "too lazy to make case studio",
    className:
      "inline-block align-middle transform rotate-8 bg-[#ea4c89] rounded-full p-3 ",
    toolTipClassName:
      "absolute top-full left-1/2 mt-4 -translate-x-1/2 z-50 w-max whitespace-nowrap rounded-lg bg-[#f54e26] px-4 py-2 text-[#fff6e8] shadow-xl",
  },
];

export default function SocialAccSection() {
  return (
    <div className=" flex flex-wrap items-center justify-center mb-5 lg:mb-20 gap-10 mt-15">
      <SocialTooltip phrases={phrases} />
    </div>
  );
}
