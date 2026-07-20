import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function FloatingShape({ position, geometry, color, scale = 1, speed = 0.3 }) {
  const ref = useRef();
  const offset = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.y += Math.sin(t) * 0.001;
    ref.current.rotation.x += 0.002;
    ref.current.rotation.y += 0.003;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      {geometry}
      <meshBasicMaterial color={color} transparent opacity={0.06} wireframe />
    </mesh>
  );
}

export default function SectionObjects() {
  return (
    <group>
      <FloatingShape
        position={[-7, 2, -5]}
        geometry={<dodecahedronGeometry args={[1, 0]} />}
        color="#2dd4bf"
        scale={1.5}
        speed={0.15}
      />
      <FloatingShape
        position={[6, 15, -6]}
        geometry={<icosahedronGeometry args={[1, 0]} />}
        color="#C084FC"
        scale={1.2}
        speed={0.12}
      />
      <FloatingShape
        position={[-5, 30, -7]}
        geometry={<octahedronGeometry args={[1, 0]} />}
        color="#2dd4bf"
        scale={1}
        speed={0.1}
      />
    </group>
  );
}
