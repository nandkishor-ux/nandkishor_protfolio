import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import CameraController from "./CameraController";
import Lighting from "./Lighting";
import Particles from "./Particles";

import SectionObjects from "./SectionObjects";

function SceneContent({ progress, mouse, isMobile }) {
  return (
    <>
      <CameraController progress={progress} mouse={mouse} />
      <Lighting progress={progress} />

      <SectionObjects />
      <Particles count={isMobile ? 100 : 400} mouse={mouse} progress={progress} />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.7}
          luminanceSmoothing={0.95}
          intensity={0.15}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}

export default function Scene3D({ progress, mouse, isMobile }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        fallback={null}
        dpr={isMobile ? 1 : [1, 1.5]}
        gl={{
          antialias: true,
          alpha: false,
          stencil: false,
          powerPreference: "default",
        }}
        camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 50 }}
        style={{ background: "#050505" }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={null}>
          <SceneContent progress={progress} mouse={mouse} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
