import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei/core/RoundedBox.js";
import * as THREE from "three";

const C = { gold: "#f3ac60", peach: "#fbce93", teal: "#5bb6a7", mint: "#b3e7d2", ink: "#172d35", metal: "#516e73", paper: "#f4e4c9", base: "#23464b" };
const SHOTS = [
  { eye: [10.8, 8.2, 12.3], target: [0, 0.4, 0] },
  { eye: [1.4, 4.1, 7.6], target: [-2.5, 0.8, 1.8] },
  { eye: [7.4, 4.3, 6.5], target: [2.9, 0.8, 1.5] },
  { eye: [-7.6, 4.6, 2.5], target: [-2.9, 0.7, -2.4] },
  { eye: [7.5, 4.6, 2.7], target: [2.8, 0.7, -2.5] },
  { eye: [3.5, 3.6, -8.6], target: [0, 0.9, -2.8] },
];
const vector = (v) => new THREE.Vector3(...v);
function Block({ size, at = [0,0,0], color = C.teal, radius = .08, rotation = [0,0,0], emissive, opacity = 1 }) {
  return <RoundedBox args={size} radius={radius} smoothness={2} position={at} rotation={rotation} castShadow receiveShadow>
    <meshStandardMaterial color={color} roughness={.66} metalness={.03} emissive={emissive || "#000000"} emissiveIntensity={emissive ? .5 : 0} opacity={opacity} transparent={opacity < 1} />
  </RoundedBox>;
}
function Ball({ at, radius = .1, color = C.mint, glow = false }) {
  return <mesh position={at} castShadow><sphereGeometry args={[radius, 16, 12]} /><meshStandardMaterial color={color} roughness={.68} emissive={glow ? color : "#000000"} emissiveIntensity={glow ? .4 : 0} /></mesh>;
}
function Tube({ a, b, color = C.teal, radius = .025 }) {
  const { midpoint, quaternion, length } = useMemo(() => {
    const av = vector(a), bv = vector(b), axis = bv.clone().sub(av);
    return { midpoint: av.clone().add(bv).multiplyScalar(.5), quaternion: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0), axis.clone().normalize()), length: axis.length() };
  }, [a, b]);
  return <mesh position={midpoint} quaternion={quaternion}><cylinderGeometry args={[radius,radius,length,8]} /><meshStandardMaterial color={color} roughness={.65} /></mesh>;
}
function Plinth({ size = [2.45,.18,2.0] }) {
  return <><Block size={size} at={[0,.08,0]} color={C.base} radius={.14}/><Block size={[size[0]-.15,.055,size[2]-.15]} at={[0,.185,0]} color={C.metal} radius={.05}/><Block size={[.65,.06,.08]} at={[0,.19,size[2]/2-.08]} color={C.gold} radius={.025}/></>;
}
function Robot() {
  const ref = useRef();
  useFrame(({ clock }) => { if(ref.current) { ref.current.position.y = .55 + Math.sin(clock.elapsedTime * 1.5)*.09; ref.current.rotation.y = Math.sin(clock.elapsedTime * .52)*.13; } });
  return <group position={[0,0,.25]}>
    <Plinth size={[2.5,.2,2.5]}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.25,0]}><ringGeometry args={[.86,.9,48]}/><meshStandardMaterial color={C.gold} emissive={C.gold} emissiveIntensity={.2} side={THREE.DoubleSide}/></mesh>
    <group ref={ref} position={[0,.55,0]}>
      <Block size={[1.05,.66,.7]} at={[0,.43,0]} color={C.gold} radius={.19}/>
      <Block size={[1.30,.88,.83]} at={[0,1.17,0]} color={C.peach} radius={.23}/>
      <Block size={[1.1,.60,.09]} at={[0,1.19,.43]} color={C.ink} radius={.14}/>
      <Block size={[.145,.21,.04]} at={[-.25,1.23,.493]} color={C.mint} radius={.05} emissive={C.mint}/>
      <Block size={[.145,.21,.04]} at={[.25,1.23,.493]} color={C.mint} radius={.05} emissive={C.mint}/>
      <Block size={[.15,.04,.04]} at={[0,1.02,.495]} color={C.mint} radius={.02}/>
      <Tube a={[0,1.60,0]} b={[0,1.85,0]} radius={.035} color={C.metal}/>
      <Ball at={[0,1.88,0]} radius={.085} color={C.mint} glow/>
      <Block size={[.22,.37,.28]} at={[-.68,.47,0]} color={C.gold} rotation={[0,0,-.23]} radius={.09}/>
      <Block size={[.22,.37,.28]} at={[.68,.47,0]} color={C.gold} rotation={[0,0,.23]} radius={.09}/>
      <Block size={[.31,.25,.39]} at={[-.31,.02,.02]} color={C.teal} radius={.08}/>
      <Block size={[.31,.25,.39]} at={[.31,.02,.02]} color={C.teal} radius={.08}/>
      <Block size={[.39,.135,.055]} at={[0,.47,.37]} color={C.ink} radius={.03}/>
      {[0,1,2].map(i=><Ball key={i} at={[-.11+i*.11,.47,.411]} radius={.024} color={i===1?C.gold:C.mint} glow/>)}
    </group>
  </group>;
}
function Workstation() {
  const signal=useRef();
  useFrame(({clock})=>{if(signal.current) signal.current.rotation.y=clock.elapsedTime*.5;});
  return <group position={[-2.9,0,1.9]} rotation={[0,.23,0]}>
    <Plinth/><Block size={[2.05,.13,1.1]} at={[0,.94,0]} color={C.paper}/>
    {[-.8,.8].map(x=><Block key={x} size={[.12,.7,.8]} at={[x,.56,0]} color={C.ink}/>)}
    <Block size={[1.45,.91,.16]} at={[0,1.51,-.25]} color={C.gold} radius={.11}/>
    <Block size={[1.27,.73,.035]} at={[0,1.51,-.155]} color={C.ink} radius={.06}/>
    {[-.44,0,.44].map((x,i)=><group key={x}>
      <Ball at={[x,1.7,-.12]} radius={.065} color={i===1?C.gold:C.mint} glow/>
      <Tube a={[x,1.64,-.12]} b={[0,1.31,-.12]} radius={.015} color={C.teal}/>
    </group>)}
    <Block size={[.87,.065,.36]} at={[0,1.05,.36]} color={C.metal} radius={.06}/>
    <group ref={signal} position={[.75,1.33,.41]}><mesh><octahedronGeometry args={[.15]}/><meshStandardMaterial color={C.mint} roughness={.28} metalness={.15}/></mesh></group>
    <Block size={[.36,.34,.45]} at={[-.74,1.13,.25]} color={C.teal} radius={.06}/>
  </group>;
}
function ResearchDesk() {
  return <group position={[2.9,0,1.9]} rotation={[0,-.23,0]}>
    <Plinth/><Block size={[2.05,.13,1.1]} at={[0,.94,0]} color={C.paper}/>
    {[-.8,.8].map(x=><Block key={x} size={[.13,.7,.82]} at={[x,.56,0]} color={C.ink}/>)}
    {[0,1,2].map(i=><group key={i} rotation={[0,.15*i,0]} position={[-.35,1.04+i*.13,.1]}><Block size={[.92,.13,.68]} color={[C.teal,C.gold,C.metal][i]} radius={.035}/><Block size={[.025,.08,.60]} at={[.46,0,0]} color={C.paper} radius={.009}/></group>)}
    <Block size={[.65,.82,.1]} at={[.62,1.43,-.22]} rotation={[-.12,-.1,0]} color={C.gold}/>
    <Block size={[.53,.67,.025]} at={[.62,1.43,-.15]} color={C.paper} rotation={[-.12,-.1,0]}/>
    {[0,1,2].map(i=><Block key={i} size={[.33,.024,.018]} at={[.62,1.59-i*.13,-.10]} color={C.metal} radius={.007}/>)}
    <mesh position={[.69,1.10,.38]}><cylinderGeometry args={[.13,.1,.22,24]}/><meshStandardMaterial color={C.teal}/></mesh>
  </group>;
}
function Toolbench() {
  const chips = [[-.63,.42,0],[.06,.42,.05],[.61,.42,-.2],[-.38,.42,-.55],[.35,.42,.55]];
  return <group position={[-2.9,0,-2.35]} rotation={[0,-.15,0]}>
    <Plinth/><Block size={[2.0,.22,1.55]} at={[0,.31,0]} color={C.ink} radius={.12}/>
    {chips.map((p,i)=><group key={i} position={p}>
      <Block size={[.43,.13,.43]} at={[0,.065,0]} color={i%2?C.gold:C.teal} radius={.035}/>
      <Block size={[.28,.035,.28]} at={[0,.15,0]} color={C.paper} radius={.025}/>
      {[-.13,0,.13].map(x=><group key={x}><Block size={[.055,.035,.12]} at={[x,.065,.26]} color={C.metal} radius={.008}/><Block size={[.055,.035,.12]} at={[x,.065,-.26]} color={C.metal} radius={.008}/></group>)}
    </group>)}
    <Tube a={[-.65,.45,.2]} b={[.6,.45,.2]} color={C.gold} radius={.018}/>
    <Tube a={[.05,.45,-.5]} b={[.05,.45,.5]} color={C.gold} radius={.018}/>
  </group>;
}
function Archive() {
  return <group position={[2.9,0,-2.35]} rotation={[0,-.15,0]}>
    <Plinth/><Block size={[1.9,.96,1.2]} at={[0,.7,0]} color={C.metal}/>
    <Block size={[1.72,.7,.06]} at={[0,.76,.62]} color={C.ink}/>
    {Array.from({length:6},(_,i)=><group key={i}><Block size={[.20,.67,.55]} at={[-.66+i*.26,.80,.32]} color={[C.gold,C.teal,C.paper][i%3]} radius={.035}/><Block size={[.11,.18,.018]} at={[-.66+i*.26,.93,.609]} color={C.ink} radius={.01}/></group>)}
    <mesh position={[0,1.52,0]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.25,.25,.08,24]}/><meshStandardMaterial color={C.gold} metalness={.3} roughness={.4}/></mesh>
    <Block size={[.08,.28,.06]} at={[-.06,1.14,0]} color={C.teal} rotation={[0,0,.2]}/>
    <Block size={[.08,.28,.06]} at={[.06,1.14,0]} color={C.teal} rotation={[0,0,-.2]}/>
  </group>;
}
function Signal() {
  const rings=useRef();
  useFrame(({clock})=>{if(rings.current) rings.current.rotation.y=clock.elapsedTime*.5;});
  return <group position={[0,0,-2.75]}>
    <Plinth size={[2.1,.18,1.8]}/><Block size={[.55,.15,.55]} at={[0,.28,0]} color={C.gold}/>
    <Tube a={[0,.35,0]} b={[0,1.65,0]} radius={.085} color={C.metal}/>
    <Ball at={[0,1.7,0]} radius={.14} color={C.gold} glow/>
    <group ref={rings} position={[0,1.7,0]}>{[.35,.57,.79].map((r,i)=><mesh key={r} rotation={[Math.PI/2,.1*i,0]}><torusGeometry args={[r,.024,8,48]}/><meshStandardMaterial color={C.mint} emissive={C.teal} emissiveIntensity={.3}/></mesh>)}</group>
    <Block size={[.47,.48,.32]} at={[.65,.47,0]} color={C.teal} radius={.075}/><Block size={[.33,.2,.03]} at={[.65,.51,.18]} color={C.ink} radius={.03}/>
  </group>;
}
function Camera({ progress }) {
  const focus = useRef(vector(SHOTS[0].target));
  const eye = useMemo(()=>new THREE.Vector3(),[]);
  const target = useMemo(()=>new THREE.Vector3(),[]);
  const eyeStops = useMemo(()=>SHOTS.map(s=>vector(s.eye)),[]);
  const focusStops = useMemo(()=>SHOTS.map(s=>vector(s.target)),[]);
  useFrame(({ camera }, delta) => {
    const p = THREE.MathUtils.clamp(progress.current, 0, SHOTS.length-1);
    const i = Math.floor(p), j = Math.min(i+1, SHOTS.length-1);
    const f = p-i, t = f*f*(3-2*f);
    eye.copy(eyeStops[i]).lerp(eyeStops[j],t);
    target.copy(focusStops[i]).lerp(focusStops[j],t);
    const ease = 1-Math.exp(-Math.min(delta,.1)*5);
    camera.position.lerp(eye,ease); focus.current.lerp(target,ease); camera.lookAt(focus.current);
  });
  return null;
}
function ContextWatch({ onFailure }) {
  const { gl } = useThree();
  useEffect(()=>{const lose=(e)=>{e.preventDefault();onFailure();}; gl.domElement.addEventListener("webglcontextlost",lose); return ()=>gl.domElement.removeEventListener("webglcontextlost",lose);},[gl,onFailure]);
  return null;
}
function World({ theme }) {
  const light=theme === "light";
  return <>
    <color attach="background" args={[light?"#e8dec9":"#112b33"]}/>
    <ambientLight intensity={1.75}/><hemisphereLight args={["#ffefd9","#34565b",1.6]}/>
    <directionalLight position={[2,9,5]} intensity={2.8} color="#ffe1b5" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-normalBias={.04}/>
    <directionalLight position={[-6,4,-5]} color="#85dfd0" intensity={1.1}/>
    <Block size={[9.4,.37,7.8]} at={[0,-.23,0]} color={light?"#b4c5ac":"#315b5a"} radius={.24}/>
    <Block size={[9.65,.24,8.05]} at={[0,-.49,0]} color={C.ink} radius={.23}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.64,0]} receiveShadow><planeGeometry args={[200,200]}/><meshStandardMaterial color={light?"#e8dec9":"#112b33"} roughness={1}/></mesh>
    {[-4.3,-3.3,-2.3,-1.3,-.3,.7,1.7,2.7,3.7].map(x=><Block key={"x"+x} size={[.016,.008,7.25]} at={[x,-.027,0]} color="#658581" radius={.001}/>)}
    {[-3.4,-2.4,-1.4,-.4,.6,1.6,2.6,3.6].map(z=><Block key={"z"+z} size={[8.85,.008,.016]} at={[0,-.027,z]} color="#658581" radius={.001}/>)}
    <Robot/><Workstation/><ResearchDesk/><Toolbench/><Archive/><Signal/>
  </>;
}
export default function LabScene({ progress, theme, onReady, onFailure }) {
  return <Canvas className="lab-canvas" aria-hidden="true" shadows dpr={[1,1.5]} camera={{ position: SHOTS[0].eye, fov: 44, near:.1, far:250 }} gl={{antialias:true, powerPreference:"low-power"}} onCreated={onReady}>
      <World theme={theme}/><Camera progress={progress}/><ContextWatch onFailure={onFailure}/>
    </Canvas>;
}
