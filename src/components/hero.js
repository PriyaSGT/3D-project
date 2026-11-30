"use client";

import React from 'react'
import Image from 'next/image'
import {useRef, useEffect} from 'react'


const hero = () => {
    const videoRef = useRef();
    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 1;
    }, []);
  return (
    <section id="hero">
        <div>
            <h1>MackBook Pro</h1>
            <Image src="/title.png" alt="MackBook title image" width={500} height={200} />
            <video src="/videos/hero.mp4" width="100%" height="100%" autoPlay={true} muted={true} playsInline={true} ref={videoRef} />
            {/* <Image src="/videos/hero-mac.gif" alt="MackBook Pro in action" width={500} height={300} /> */}
            <button>Buy Now</button>
            <p>From $1,999 or $166.62/mo. for 12 mo.</p>
        </div>
    </section>
  )
}

export default hero