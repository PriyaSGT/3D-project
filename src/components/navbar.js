"use client";
 
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { navLinks } from "@/constants";
 
gsap.registerPlugin(useGSAP);
 
// Crossing this scroll position (in px) triggers the header "bounce".
const THRESHOLD = 50;
const SOLID = "rgba(0,0,0,1)"; // header at the top of the page
const CLEAR = "rgba(0,0,0,0)"; // header after scrolling (transparent)
 
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
 
  const rootRef = useRef(null); // wraps header + mobile menu (GSAP scope)
  const headerRef = useRef(null);
  const menuTl = useRef(null); // mobile menu open/close timeline, built once
 
  const toggleMenu = () => setIsOpen((open) => !open);
  const closeMenu = () => setIsOpen(false);
 
  // 1) Header scroll animation (your original idea):
  //    when the page crosses THRESHOLD (going down OR up), the header
  //    slides up by 100px and then comes back to its place.
  useEffect(() => {
    const header = headerRef.current;
    let scrolled = window.scrollY > THRESHOLD;
    gsap.set(header, { backgroundColor: scrolled ? CLEAR : SOLID });
    let tl;
 
    const onScroll = () => {
      const now = window.scrollY > THRESHOLD;
      if (now === scrolled) return; // state didn't change, do nothing
      scrolled = now;
 
      tl?.kill(); // stop a half-finished bounce before starting a new one
      tl = gsap
        .timeline()
        .to(header, { y: -100, duration: 0.5, ease: "power2.in" }) // go up
        .set(header, { backgroundColor: now ? CLEAR : SOLID })
        .to(header, { y: 0, duration: 0.5, ease: "power3.out" }); // come back
    };
 
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      tl?.kill();
    };
  }, []);
 
  // 2) Mobile menu timeline. Built ONCE, then we only play() / reverse() it.
  useGSAP(
    () => {
      menuTl.current = gsap
        .timeline({ paused: true })
        .set(".menu-overlay", { visibility: "visible" })
        // Curtain: reveal the panel from top to bottom.
        .fromTo(
          ".menu-overlay",
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power4.inOut" }
        )
        // Each link slides up from behind its own mask (overflow-hidden <li>).
        .fromTo(
          ".menu-item-inner",
          { yPercent: 110 },
          { yPercent: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 },
          "-=0.3"
        );
    },
    { scope: rootRef }
  );
 
  // 3) When isOpen changes: animate, lock page scroll, listen for Esc.
  useEffect(() => {
    const tl = menuTl.current;
    if (isOpen) tl?.timeScale(1).play();
    else tl?.timeScale(1.4).reverse(); // close a bit faster than open
 
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
 
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);
 
  // 4) If the screen grows to desktop size while the menu is open, close it.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setIsOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);
 
  const lineAnim = {
  transition:
    "stroke-dasharray 600ms cubic-bezier(0.4,0,0.2,1), stroke-dashoffset 600ms cubic-bezier(0.4,0,0.2,1)",
};
  return (
    <div ref={rootRef}>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 bg-black text-white">
        <nav className="flex h-16 w-full items-center justify-between px-0 mx-0 md:h-20">
          <Link href="/" onClick={closeMenu} aria-label="Home" className="shrink-0">
            <Image
              src="/sgtu-logo.png"
              alt="Logo"
              width={100}
              height={50}
              priority
              className="h-auto w-20 md:w-[120px]"
            />
          </Link>
 
          {/* Desktop: all links in one row (hidden below 1024px) */}
          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-[15px] opacity-80 transition-opacity duration-300 hover:opacity-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
 
          {/* Mobile/tablet: hamburger (hidden from 1024px up) */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="menu-toggle -mr-2 cursor-pointer p-1 lg:hidden"
          >
            <svg
  viewBox="0 0 100 100"
  className="h-11 w-11"
  aria-hidden="true"
  fill="none"
  stroke="white"
  strokeWidth="6"
>
  {/* Top line: hamburger -> one half of the X */}
  <path
    d="M 20,29.000046 H 80.000231 C 80.000231,29.000046 94.498839,28.817352 94.532987,66.711331 94.543142,77.980673 90.966081,81.670246 85.259173,81.668997 79.552261,81.667751 75.000211,74.999942 75.000211,74.999942 L 25.000021,25.000058"
    style={{
      ...lineAnim,
      strokeDasharray: isOpen ? "90 207" : "60 207",
      strokeDashoffset: isOpen ? -134 : 0,
    }}
  />
  {/* Middle line: shrinks to nothing when open */}
  <path
    d="M 20,50 H 80"
    style={{
      ...lineAnim,
      strokeDasharray: isOpen ? "1 60" : "60 60",
      strokeDashoffset: isOpen ? -30 : 0,
    }}
  />
  {/* Bottom line: hamburger -> other half of the X */}
  <path
    d="M 20,70.999954 H 80.000231 C 80.000231,70.999954 94.498839,71.182648 94.532987,33.288669 94.543142,22.019327 90.966081,18.329754 85.259173,18.331003 79.552261,18.332249 75.000211,25.000058 75.000211,25.000058 L 25.000021,74.999942"
    style={{
      ...lineAnim,
      strokeDasharray: isOpen ? "90 207" : "60 207",
      strokeDashoffset: isOpen ? -134 : 0,
    }}
  />
</svg>
          </button>
        </nav>
      </header>
 
      {/* Mobile menu panel. Starts hidden; the GSAP timeline reveals it. */}
      <div
        id="mobile-menu"
        className="menu-overlay invisible fixed inset-0 z-40 overflow-y-auto bg-black text-white lg:hidden"
        aria-hidden={!isOpen}
      >
        <ul className="flex min-h-full flex-col justify-center gap-4 px-5 pb-10 pt-24 md:px-10">
          {navLinks.map((link) => (
            <li key={link.label} className="overflow-hidden">
              <Link
                href={link.href}
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
                className="menu-item-inner block py-1 text-3xl transition-opacity duration-300 hover:opacity-60 sm:text-5xl"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
 