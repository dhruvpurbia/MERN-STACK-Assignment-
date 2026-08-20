import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Text } from '@react-three/drei';
import { useRef } from 'react';
import type { Mesh } from 'three';
function Core(){const ref=useRef<Mesh>(null);useFrame((s)=>{if(ref.current){ref.current.rotation.y=s.clock.elapsedTime*.35;ref.current.rotation.x=Math.sin(s.clock.elapsedTime*.5)*.12}});return <group><Float speed={2} rotationIntensity={.4} floatIntensity={1.2}><mesh ref={ref}><icosahedronGeometry args={[1.45,1]}/><meshStandardMaterial color="#0f172a" metalness={.85} roughness={.18} emissive="#0891b2" emissiveIntensity={.22}/></mesh></Float>{['</>','{ }','TS','API'].map((t,i)=><Text key={t} position={[Math.cos(i*Math.PI/2)*2.35,Math.sin(i)*.7,Math.sin(i*Math.PI/2)*2.35]} fontSize={.28} color="#67e8f9">{t}</Text>)}</group>}
export default function DeveloperScene(){return <Canvas camera={{position:[0,0,5],fov:45}} dpr={[1,1.5]}><ambientLight intensity={.7}/><pointLight position={[3,4,4]} intensity={12} color="#67e8f9"/><pointLight position={[-3,-2,2]} intensity={5} color="#8b5cf6"/><Core/><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.7}/></Canvas>}
