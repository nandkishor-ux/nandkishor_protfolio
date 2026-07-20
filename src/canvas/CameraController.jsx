import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraController({ progress, mouse }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 8));

  useEffect(() => {
    camera.position.set(0, 0, 8);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame(() => {
    const yTarget = -progress * 12;
    const zTarget = 8 - progress * 1.5;

    camera.position.y += (yTarget - camera.position.y) * 0.06;
    camera.position.z += (zTarget - camera.position.z) * 0.06;

    const lookY = camera.position.y + 1;
    const lookX = (mouse?.x || 0) * 0.15;
    target.current.set(lookX, lookY, 0);
    camera.lookAt(target.current);
  });

  return null;
}
