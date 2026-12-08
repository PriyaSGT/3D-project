
import React, { useRef } from 'react';
import { PresentationControls } from '@react-three/drei';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import MacbookModel16 from '../models/Macbook-16';
import MacbookModel14 from '../models/Macbook-14';

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;

const fadeMeshes = (group, opacity) => {
    if (!group) return;

    group.traverse((child) => {
        if (child.isMesh) {
            child.material.transparent = true;

            gsap.to(child.material, {
                opacity,
                duration: ANIMATION_DURATION,
                ease: 'power2.inOut'
            });
        }
    });
};

const moveGroup = (group, x) => {
    if (!group) return;

    gsap.to(group.position, {
        x,
        duration: ANIMATION_DURATION,
        ease: 'power2.inOut'
    });
};

const ModelSwitcher = ({ scale, isMobile }) => {
    const smallMacbookRef = useRef();
    const largeMacbookRef = useRef();
    const isFirstRender = useRef(true);

    const showLargeMacbook = scale === 0.08 || scale === 0.05;

    useGSAP(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;

            // Set initial visibility without animation
            const setOpacity = (group, opacity) => {
                if (!group) return;

                group.traverse((child) => {
                    if (child.isMesh) {
                        child.material.transparent = true;
                        child.material.opacity = opacity;
                    }
                });
            };

            setOpacity(
                smallMacbookRef.current,
                showLargeMacbook ? 0 : 1
            );

            setOpacity(
                largeMacbookRef.current,
                showLargeMacbook ? 1 : 0
            );

            smallMacbookRef.current.position.x =
                showLargeMacbook ? -OFFSET_DISTANCE : 0;

            largeMacbookRef.current.position.x =
                showLargeMacbook ? 0 : OFFSET_DISTANCE;

            return;
        }

        // Animate when switching models
        if (showLargeMacbook) {
            moveGroup(smallMacbookRef.current, -OFFSET_DISTANCE);
            moveGroup(largeMacbookRef.current, 0);

            fadeMeshes(smallMacbookRef.current, 0);
            fadeMeshes(largeMacbookRef.current, 1);
        } else {
            moveGroup(smallMacbookRef.current, 0);
            moveGroup(largeMacbookRef.current, OFFSET_DISTANCE);

            fadeMeshes(smallMacbookRef.current, 1);
            fadeMeshes(largeMacbookRef.current, 0);
        }

    }, [showLargeMacbook]);



    const controlsConfig = {
        snap: true,
        speed: 3,
        zoom: 1,
        polar: [-Math.PI / 2, Math.PI / 2],
        azimuth: [-Infinity, Infinity],
        config: {
            mass: 1,
            tension: 0,
            friction: 26
        }
    };

    return (
        <>
            <PresentationControls {...controlsConfig}>
                <group ref={largeMacbookRef}>
                    <MacbookModel16
                        scale={isMobile ? 0.05 : 0.08}
                        position={[0, 0, 0]}
                    />
                </group>
            </PresentationControls>

            {/* Small MacBook model */}

            <PresentationControls {...controlsConfig}>
                <group ref={smallMacbookRef}>
                    <MacbookModel14
                        scale={isMobile ? 0.03 : 0.06}
                        position={[0, 0, 0]}
                    />
                </group>
            </PresentationControls>

        </>
    );
};

export default ModelSwitcher;
