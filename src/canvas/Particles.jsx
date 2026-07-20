import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Particles({ count = 800, mouse, progress }) {
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { positions, speeds, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const siz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 1] = Math.random() * 20 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 4;
      spd[i] = 0.002 + Math.random() * 0.008;
      siz[i] = 0.008 + Math.random() * 0.025;
    }
    return { positions: pos, speeds: spd, sizes: siz };
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const time = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      dummy.position.set(
        positions[i3] + Math.sin(time * speeds[i] + i) * 0.3 + (mouse?.x || 0) * 0.5,
        positions[i3 + 1] + Math.sin(time * speeds[i] * 0.5 + i * 0.5) * 0.2,
        positions[i3 + 2] + Math.cos(time * speeds[i] + i) * 0.2
      );
      dummy.scale.setScalar(sizes[i]);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#67F28A" transparent opacity={0.15} />
    </instancedMesh>
  );
}
