import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Lighting({ progress }) {
  const keyRef = useRef();
  const rimRef = useRef();

  useFrame(() => {
    if (!keyRef.current || !rimRef.current) return;
    const angle = progress * Math.PI * 2;
    keyRef.current.position.x = Math.sin(angle) * 8;
    keyRef.current.position.z = Math.cos(angle) * 8 + 4;
    rimRef.current.position.x = Math.sin(angle + Math.PI) * 6;
    rimRef.current.position.z = Math.cos(angle + Math.PI) * 6 + 4;
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight
        ref={keyRef}
        position={[4, 8, 6]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      >
        <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10]} />
      </directionalLight>
      <directionalLight
        ref={rimRef}
        position={[-4, 6, -4]}
        intensity={0.3}
        color="#F472B6"
      />
      <pointLight position={[0, 2, 0]} intensity={0.15} color="#C084FC" />
      <fog attach="fog" args={["#07090c", 18, 40]} />
    </>
  );
}
