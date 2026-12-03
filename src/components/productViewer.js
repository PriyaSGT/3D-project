"use client";

import React from 'react'
import useMacBookStore from '@/store/index';
import clsx from 'clsx';
import {Canvas} from '@react-three/fiber';
import {Box} from '@react-three/drei';
import {OrbitControls} from '@react-three/drei';
import MacbookModel14 from './models/Macbook-14';
import StudioLights from '@/components/three/studioLights';
import ModelSwitcher from '@/components/three/ModelSwitcher';
import {useMediaQuery} from "react-responsive";

const productViewer = () => {
    const {color, scale, setColor, setScale} = useMacBookStore();
    const isMobile = useMediaQuery({query: '(max-width: 1024px)'})
  return (
    <section id="product-viewer">
        <h2>Take a closer look.</h2>
        <div className="controls">
            <p className="info">Macbook Pro | Available in 14" & 16" in Space Gray & Dark Colors</p>
            <div className="flex-center gap-5 mt-5">
                <div className="color-control">
                    <div className={clsx('bg-neutral-300', color === '#adb5bd' && 'active')} onClick={() => setColor('#adb5bd')}/>
                    <div className={clsx('bg-neutral-900', color === '#606060' && 'active')} onClick={() => setColor('#606060')}/>
                </div>

                <div className="size-control">
                    <div className={clsx(scale === 0.06 ? 'bg-white text-black': 'bg-transparent text-white')} onClick={() => setScale(0.06)}>
                        <p>14"</p>
                    </div>
                    <div className={clsx(scale === 0.08 ? 'bg-white text-black': 'bg-transparent text-white')} onClick={() => setScale(0.08)}>
                        <p>16"</p>
                    </div>
                </div>

            </div>
        </div>
        
        <Canvas id="canvas" camera={{position: [0, 3, 5], fov:60, near:0.1, far:1000}} shadows className="relative mx-auto mb-20"> 
            {/* <Box position={[0, 0, 0]} scale= {10 * scale} material-color={color}  />
            <OrbitControls enableZoom={true} /> */}
            <StudioLights />
            {/* <MacbookModel14 scale={0.06} position={[-1, 0, 0] } color={color} /> */}
            <ModelSwitcher scale={isMobile ? scale - 0.03 : scale} isMobile={isMobile} />        </Canvas>
    </section>
  )
}

export default productViewer;