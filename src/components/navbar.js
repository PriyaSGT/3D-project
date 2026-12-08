"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { navLinks } from "@/constants";

// Itna scroll hone ke baad header "scrolled" mode me jaayega
const THRESHOLD = 50;
const SOLID = "rgba(0,0,0,1)";
const CLEAR = "rgba(0,0,0,0)";

export default function Navbar() {
  const headerRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    // Page already scrolled hai (refresh pe) to bina animation ke sahi state set karo
    let scrolled = window.scrollY > THRESHOLD;
    gsap.set(header, { backgroundColor: scrolled ? CLEAR : SOLID });

    let tl;

    const onScroll = () => {
      const now = window.scrollY > THRESHOLD;
      if (now === scrolled) return; // state nahi badli, kuch mat karo
      scrolled = now;

      tl?.kill();
      tl = gsap
        .timeline()
        // 1) Pehle upar -100px chala jaye
        .to(header, { y: -100, duration: 0.5, ease: "power2.in" })
        // 2) Upar chhupa hone par background badlo
        // .set(header, { backgroundColor: now ? CLEAR : SOLID })
        // 3) Phir original position pe wapas aa jaye
        .to(header, { y: 0, duration: 0.5, ease: "power3.out" });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      tl?.kill();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed left-0 top-0 z-50 flex-center w-full px-16 py-4"
      style={{ backgroundColor: SOLID }}
    >
      <nav className="w-[100%] flex-between m-0">
        <Link href="#">
          <Image src="/sgtu-logo.png" alt="Logo" className="w-auto" width={100} height={50} />
        </Link>
        <ul className="flex space-x-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="text-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}