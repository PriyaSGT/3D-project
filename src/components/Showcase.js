"use client";

import React from 'react'
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from 'react-responsive';
import { useGSAP } from '@gsap/react';  

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ANIMATION_DURATION = 1;

const Showcase = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)' });
    useGSAP(() => {
        if(!isTablet){
            const timeline =  gsap.timeline({
                scrollTrigger: {
                    trigger: "#showcase",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                    pin: true,
                }
            });
            
            timeline
            .to('.mask img', { transform: 'scale(1.1)'})
            .to('.content', { opacity: 1, y: 0, ease: 'power1.in' });
        }
    }, [isTablet]);
    return (
        <section id="showcase">
            <div className="media">
                <video src="/videos/game.mp4" autoPlay loop muted playsInline />
                <div className="mask">
                    <img src="/mask-logo.svg" alt="Showcase Mask"/>
                </div>
            </div>
            <div className="content">
                <div className="wrapper">
                    <div className="lg:max-w-md">
                        <h2>Rocket Chip</h2>
                        <div className="space-y-5 mt-7 pe-10">
                            <p> Introducing {""} 
                                <span className="text-white">M4 the next generation of Apple Silicon</span> . M4 powers</p>
                            <p>the new MacBook Pro with unprecedented performance and efficiency, enabling you to tackle demanding tasks with ease.</p>
                            <p>With M4, you can experience faster app launches, smoother multitasking, and improved battery life, all while enjoying the sleek design and portability of the MacBook Pro.</p>
                            <p className="text-primary"><a href="#">lorem ipsum dolor sit amet</a></p>
                        </div>
                    </div>
                    <div className="max-w-3xs space-y-14">
                        <div className="space-y-2">
                            <p>Up to</p>
                            <p>4X Faster</p>
                            <p>pro rendering performance</p>
                            <p>than M2</p>
                        </div>
                        <div className="space-y-2">
                            <p>Up to</p>
                            <p>1.5X Faster</p>
                            <p>CPU performance than M2</p>
                        </div>
                    </div>
                    
                </div>
            </div>
        </section>
    )
}

export default Showcase