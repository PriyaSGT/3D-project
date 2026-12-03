import Image from "next/image";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ProductViewer from "../components/productViewer";
import gsap from "gsap";
import {ScrollTrigger, SplitText} from "gsap/all";
 
gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navbar />
      <main className="flex flex-1 w-full flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
      <Hero />
      <ProductViewer />
      </main>
    </div>
  );
}
