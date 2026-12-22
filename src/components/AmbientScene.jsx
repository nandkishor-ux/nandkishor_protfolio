import Scene3D from "../canvas/Scene";
import useScrollProgress from "../hooks/useScrollProgress";
import useMousePosition from "../hooks/useMousePosition";

export default function AmbientScene() {
  const { progress } = useScrollProgress();
  const mouse = useMousePosition();
  return <Scene3D progress={progress} mouse={mouse} isMobile={false} />;
}
