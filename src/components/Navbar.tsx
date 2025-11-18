"use client";
import React from "react";
import { FloatingNav } from "@/components/ui/floating-navbar";
// import { IconHome, IconMessage, IconUser } from "@tabler/icons-react";
export default function FloatingNavDemo() {
  const navItems = [
    {
      name: "About",
      link: "/about",
      // icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Services",
      link: "/services",
      // icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Work",
      link: "/work",
      // icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Contact",
      link: "/contact",
      // icon: (
      //   <IconMessage className="h-4 w-4 text-neutral-500 dark:text-white" />
      // ),
    },
  ];
  return (
    <div className="relative  w-full">
      <FloatingNav navItems={navItems} />
      {/* <DummyContent /> */}
    </div>
  );
}
// const DummyContent = () => {
//   return (
//     <div className="grid grid-cols-1 h-[40rem] w-full bg-white dark:bg-black relative border border-neutral-200 dark:border-white/[0.2] rounded-md">
//       <p className="dark:text-white text-neutral-600 text-center text-4xl mt-40 font-bold">
//         Scroll back up to reveal Navbar
//       </p>
//       <p className="dark:text-white text-neutral-600 text-center text-4xl mt-40 font-bold">
//         Scroll back up to reveal Navbar
//       </p>

//       <div className="inset-0 absolute bg-grid-black/[0.1] dark:bg-grid-white/[0.2]" />
//     </div>
//   );
// };

{
  /* <div className="fixed w-full navbar bg-black flex justify-between items-center py-[0.6rem] px-[8.3rem] text-white">
  <div className="logo">
    <h1 className="text-[#f54e26] font-bold text-6xl">VSK</h1>
  </div>
  <div className="menu">
    <ul className="flex gap-6 text-[#a7a9be] font-base  cursor-pointer">
      <li className="hover:text-[#f54e26]">About</li>
      <li className="hover:text-[#f54e26]">Services</li>
      <li className="hover:text-[#f54e26]">Work</li>
      <li className="hover:text-[#f54e26]">Contact</li>
    </ul>
  </div>
</div>; */
}
