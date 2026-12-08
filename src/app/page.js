import Image from "next/image";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ProductViewer from "../components/productViewer";
import gsap from "gsap";
import {ScrollTrigger, SplitText} from "gsap/all";
import Showcase from "@/components/Showcase";
import WorkSection from '@/components/WorkStation';

// Server component: it only renders the client component, no GSAP here.
export const metadata = { title: 'Work' };
 
gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-black bg-zinc-50 font-sans relative">
      <Navbar />
      <main className="flex flex-1 w-full flex-col items-center justify-between py-20 bg-white  sm:items-start">
      {/* <Hero />
      <ProductViewer />
      <Showcase /> */}
      <WorkSection />
      </main>
    </div>
  );
}
