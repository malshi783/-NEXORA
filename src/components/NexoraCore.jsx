import { Canvas } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";

function Crystal() {
  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
    >
      <group>
        {/* Main crystal */}
        <mesh>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshPhysicalMaterial
            color="#8065ff"
            metalness={0.65}
            roughness={0.12}
            transparent
            opacity={0.85}
            wireframe
          />
        </mesh>

        {/* Inner crystal */}
        <mesh scale={0.6}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#32e6ff"
            emissive="#5225ff"
            emissiveIntensity={2}
            wireframe
          />
        </mesh>

        {/* First orbital ring */}
        <mesh rotation={[1.1, 0.2, 0]}>
          <torusGeometry args={[2, 0.012, 16, 120]} />
          <meshBasicMaterial color="#8d65ff" />
        </mesh>

        {/* Second orbital ring */}
        <mesh rotation={[0.4, 1.2, 0.5]}>
          <torusGeometry args={[1.8, 0.009, 16, 120]} />
          <meshBasicMaterial color="#36dfff" />
        </mesh>
      </group>
    </Float>
  );
}

export default function NexoraCore() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={1.5} />

      <pointLight
        position={[3, 3, 3]}
        intensity={25}
        color="#825cff"
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={15}
        color="#20dfff"
      />

      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      <Crystal />
    </Canvas>
  );
}