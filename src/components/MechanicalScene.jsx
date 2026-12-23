import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Gear({ radius=1, teeth=12, depth=.22, color="#8aa7c7", speed=.25, reverse=false, position=[0,0,0] }) {
  const group = useRef();
  const shape = new THREE.Shape();
  const steps = teeth * 4;
  for (let i=0;i<steps;i++) {
    const a = (i/steps)*Math.PI*2;
    const r = radius * (i%4===0 || i%4===1 ? 1 : .88);
    const x = Math.cos(a)*r, y = Math.sin(a)*r;
    if (i===0) shape.moveTo(x,y); else shape.lineTo(x,y);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0,0,radius*.24,0,Math.PI*2,true);
  shape.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.025});
  useFrame((_,delta)=>{ if(group.current) group.current.rotation.z += delta*speed*(reverse?-1:1); });
  return <group ref={group} position={position}>
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color={color} metalness={.82} roughness={.27}/>
    </mesh>
    <mesh position={[0,0,depth+.015]}>
      <torusGeometry args={[radius*.34,.035,10,48]}/>
      <meshStandardMaterial color="#d3e4f5" metalness={.9} roughness={.2}/>
    </mesh>
    {[0,1,2,3,4,5].map(i=><mesh key={i} position={[Math.cos(i*Math.PI/3)*radius*.68,Math.sin(i*Math.PI/3)*radius*.68,depth+.02]}>
      <cylinderGeometry args={[.045,.045,.035,12]}/>
      <meshStandardMaterial color="#172638" metalness={.8}/>
    </mesh>)}
  </group>;
}

function Assembly() {
  const shaft = useRef();
  useFrame((_,delta)=>{ if(shaft.current) shaft.current.rotation.x += delta*.08; });
  return <>
    <ambientLight intensity={1.1}/>
    <directionalLight position={[4,5,6]} intensity={3} castShadow/>
    <pointLight position={[-4,-2,3]} intensity={22} color="#2d8cff"/>
    <Float speed={1.2} rotationIntensity={.12} floatIntensity={.22}>
      <group rotation={[.68,-.42,-.25]}>
        <Gear radius={1.12} teeth={16} color="#91a9c4" position={[-.72,0,0]}/>
        <Gear radius={.78} teeth={12} color="#4d8cc9" speed={.34} reverse position={[.93,.22,.12]}/>
        <Gear radius={.53} teeth={10} color="#c1cbd7" speed={.42} position={[.04,-1.08,-.15]}/>
        <mesh ref={shaft} position={[-.72,0,-.5]} rotation={[Math.PI/2,0,0]}>
          <cylinderGeometry args={[.12,.12,1.5,32]}/>
          <meshStandardMaterial color="#c4d2df" metalness={.9} roughness={.2}/>
        </mesh>
        <mesh position={[-.72,0,-.52]} rotation={[Math.PI/2,0,0]}>
          <torusGeometry args={[.19,.035,12,48]}/>
          <meshStandardMaterial color="#5d9fe5" metalness={.9}/>
        </mesh>
      </group>
    </Float>
    <ContactShadows position={[0,-2.1,0]} opacity={.42} scale={8} blur={2.5}/>
    <Environment preset="city"/>
    <OrbitControls enablePan={false} minDistance={4.4} maxDistance={8} autoRotate autoRotateSpeed={.45}/>
  </>;
}

export default function MechanicalScene() {
  return <div className="scene-canvas"><Canvas camera={{position:[0,0,5.6],fov:42}} dpr={[1,1.6]} gl={{antialias:true,alpha:true}}><Assembly/></Canvas><div className="scene-hint">DRAG TO ROTATE · SCROLL TO ZOOM</div></div>;
}