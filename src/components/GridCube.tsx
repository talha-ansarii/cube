import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface GridCubeProps {
  a: number;
  b: number;
  c: number;
  explode: boolean;
  showOuter: boolean;
}

const CubeInstance = ({ 
  position, 
  isInternal, 
  showOuter, 
  explode,
  centerOffset
}: { 
  position: [number, number, number], 
  isInternal: boolean, 
  showOuter: boolean,
  explode: boolean,
  centerOffset: [number, number, number]
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Calculate exploded position
  const targetPosition = useMemo(() => {
    const spacing = explode ? 1.5 : 1.0;
    return [
      (position[0] - centerOffset[0]) * spacing,
      (position[1] - centerOffset[1]) * spacing,
      (position[2] - centerOffset[2]) * spacing
    ];
  }, [position, centerOffset, explode]);

  // Animation frame for smooth movement and opacity
  useFrame((_state, delta) => {
    if (meshRef.current) {
      // Smooth position interpolation
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetPosition[0], 10 * delta);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetPosition[1], 10 * delta);
      meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetPosition[2], 10 * delta);

      // Smooth opacity interpolation
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      const targetOpacity = (!isInternal && !showOuter) ? 0.0 : (isInternal ? 1.0 : (explode ? 0.8 : 0.9));
      material.opacity = THREE.MathUtils.lerp(material.opacity, targetOpacity, 10 * delta);
      
      // Update visibility optimization
      if (material.opacity < 0.01) {
        meshRef.current.visible = false;
      } else {
        meshRef.current.visible = true;
      }
    }
  });

  return (
    <RoundedBox
      ref={meshRef}
      args={[0.95, 0.95, 0.95]} 
      radius={0.05}
      smoothness={4}
    >
      <meshStandardMaterial 
        color={isInternal ? "#f97316" : "#eab308"} 
        transparent
        opacity={1}
        roughness={isInternal ? 0.2 : 0.5}
        metalness={isInternal ? 0.8 : 0.1}
      />
    </RoundedBox>
  );
};

export const GridCube: React.FC<GridCubeProps> = ({ a, b, c, explode, showOuter }) => {
  const cubes = useMemo(() => {
    const items = [];
    const centerOffset: [number, number, number] = [(a - 1) / 2, (b - 1) / 2, (c - 1) / 2];

    for (let x = 0; x < a; x++) {
      for (let y = 0; y < b; y++) {
        for (let z = 0; z < c; z++) {
          const isInternal = x > 0 && x < a - 1 && y > 0 && y < b - 1 && z > 0 && z < c - 1;
          items.push({
            id: `${x}-${y}-${z}`,
            position: [x, y, z] as [number, number, number],
            isInternal,
            centerOffset
          });
        }
      }
    }
    return items;
  }, [a, b, c]);

  return (
    <Canvas camera={{ position: [a * 1.5, b * 1.5, c * 1.5], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#eab308" />
      <Environment preset="city" />
      
      <group>
        {cubes.map((cube) => (
          <CubeInstance 
            key={cube.id} 
            position={cube.position} 
            isInternal={cube.isInternal}
            showOuter={showOuter}
            explode={explode}
            centerOffset={cube.centerOffset}
          />
        ))}
      </group>

      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={!explode}
        autoRotateSpeed={1}
      />
    </Canvas>
  );
};
