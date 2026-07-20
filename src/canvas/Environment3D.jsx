import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Ring({ radius, tubeRadius, color, opacity, rotationSpeed }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * rotationSpeed * 0.1;
      ref.current.rotation.z += delta * rotationSpeed * 0.05;
    }
  });
  return (
    <mesh ref={ref} position={[0, 0, -6]}>
      <torusGeometry args={[radius, tubeRadius, 16, 48]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} wireframe />
    </mesh>
  );
}

export default function Environment3D({ progress }) {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.y = -progress * 15;
    }
  });

  const rings = useMemo(
    () => [
      { radius: 4, tubeRadius: 0.015, color: "#2dd4bf", opacity: 0.08, rotationSpeed: 0.2 },
      { radius: 6, tubeRadius: 0.01, color: "#DAF1DE", opacity: 0.05, rotationSpeed: 0.1 },
    ],
    []
  );

  return (
    <group ref={groupRef}>
      {rings.map((r, i) => (
        <Ring key={i} {...r} />
      ))}
    </group>
  );
}
