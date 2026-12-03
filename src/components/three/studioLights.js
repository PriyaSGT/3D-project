
import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

const StudioLights = () => {
  return (
    <>
      {/* Main lighting */}
      {/* <ambientLight intensity={0.5} /> */}

      <spotLight
        position={[-2, 10, 5]}
        angle={Math.PI / 4}
        penumbra={0.5}
        intensity={80}
        distance={30}
        decay={2}
        castShadow
      />

      <spotLight
        position={[0, -10, 10]}
        angle={Math.PI / 4}
        penumbra={0.5}
        intensity={50}
        distance={30}
        decay={2}
      />

      <spotLight
        position={[5, 8, 5]}
        angle={Math.PI / 4}
        penumbra={0.5}
        intensity={60}
        distance={30}
        decay={2}
      />

      {/* Environment reflections */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[-10, 5, -5]}
          scale={10}
          rotation-y={Math.PI / 2}
        />
        <Lightformer
          form="rect"
          intensity={3}
          position={[10, 0, -1]}
          scale={10}
          rotation-y={Math.PI / 2}
        />
      </Environment>
    </>
  );
};

export default StudioLights;
