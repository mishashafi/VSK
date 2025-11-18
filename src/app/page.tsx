import Image from "next/image";
import FloatingNavDemo from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import ServiceSection from "@/components/ServiceSection";
import WorkSection from "@/components/WorkSection";
import SocialAccSection from "@/components/SocialAccSection";
import { Review } from "@/components/Reviews";
import GetInTouchSection from "@/components/GetInTouchSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="w-full overflow-x-hidden ">
        <FloatingNavDemo />
        <HeroSection />
        <IntroSection />
        <ServiceSection />
        <WorkSection />
        <Review />
        <SocialAccSection />
        <GetInTouchSection />
        <Footer />
      </div>
    </>
  );
}
