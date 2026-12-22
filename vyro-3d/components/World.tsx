 "use client";
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
function Orb({position,scale,color}:{position:[number,number,number],scale:number,color:string}) {
 const ref=useRef<THREE.Mesh>(null);
 useFrame((s)=>{if(ref.current){ref.current.rotation.x=s.clock.elapsedTime*.12;ref.current.rotation.y=s.clock.elapsedTime*.18;}});
 return <Float speed={1.2} rotationIntensity={.5} floatIntensity={1.1}><mesh ref={ref} position={position} scale={scale}><icosahedronGeometry args={[1,2]}/><MeshDistortMaterial color={color} roughness={.18} metalness={.75} distort={.28} speed={2}/></mesh></Float>
}
export default function World(){return <div className="world"><Canvas camera={{position:[0,0,9],fov:55}}><ambientLight intensity={.65}/><pointLight position={[4,4,5]} intensity={35} color="#2e8cff"/><pointLight position={[-5,-3,2]} intensity={18} color="#7c3cff"/><Stars radius={70} depth={35} count={1500} factor={2} fade/><Orb position={[-4,1,-2]} scale={1.25} color="#174e91"/><Orb position={[4,-1,-3]} scale={1.8} color="#182b5a"/><Orb position={[1,3,-6]} scale={.8} color="#284b86"/></Canvas></div>}
