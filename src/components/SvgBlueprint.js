// components/SvgBlueprint.js
'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SvgBlueprint() {
  const svgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray('.draw-path path');
      
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 2,
        stagger: 0.1,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 80%',
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={svgRef} className="absolute inset-0 z-0 opacity-20 pointer-events-none w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-5xl">
        <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="draw-path">
          {/* Yahan aapke saare SVG paths aayenge (Jo maine pichli baar diye the) */}
          <path d="M 50 450 L 750 450" />
          <path d="M 100 450 L 100 320 L 280 320 L 280 450" />
          <path d="M 200 320 L 200 180 L 450 180 L 450 320" />
          <path d="M 450 320 L 450 260 L 700 260 L 700 450" />
          {/* ... baaki paths ... */}
        </g>
      </svg>
    </div>
  );
}