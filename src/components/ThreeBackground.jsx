import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = () => {
  const ref = useRef();
  const particleCount = 2000;

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Random positions in a sphere
      const radius = Math.random() * 25 + 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Gradient colors (crimson to purple to violet)
      const colorChoice = Math.random();
      if (colorChoice < 0.33) {
        colors[i3] = 0.827; // Crimson R
        colors[i3 + 1] = 0.184;
        colors[i3 + 2] = 0.184;
      } else if (colorChoice < 0.66) {
        colors[i3] = 0.416; // Royal Purple R
        colors[i3 + 1] = 0.106;
        colors[i3 + 2] = 0.604;
      } else {
        colors[i3] = 0.710; // Neon Violet R
        colors[i3 + 1] = 0.090;
        colors[i3 + 2] = 1.0;
      }
    }

    return { positions, colors };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (ref.current) {
      ref.current.rotation.x = time * 0.05;
      ref.current.rotation.y = time * 0.075;
      
      // Subtle breathing effect
      ref.current.scale.x = 1 + Math.sin(time * 0.5) * 0.1;
      ref.current.scale.y = 1 + Math.sin(time * 0.5) * 0.1;
      ref.current.scale.z = 1 + Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <Points ref={ref} positions={particles.positions} colors={particles.colors}>
      <PointMaterial
        transparent
        vertexColors
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
};

const ThreeBackground = () => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <ParticleField />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
