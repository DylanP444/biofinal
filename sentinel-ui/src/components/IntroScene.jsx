import { Canvas, useFrame } from "@react-three/fiber";
import { Text, OrbitControls, useGLTF } from "@react-three/drei";
import { useRef, Suspense } from "react";

/* -------------------------------
   Real Kidney Model (with float)
-------------------------------- */
function KidneyModel() {
  const ref = useRef();
  const { scene } = useGLTF("/models/kidney.glb");

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y += 0.002;
      ref.current.rotation.x = 0.06;

      // subtle vertical float (VERY small)
      ref.current.position.y =
        -0.9 + Math.sin(clock.elapsedTime * 0.8) * 0.05;
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={1.5}
      position={[0, -0.9, 0]}
    />
  );
}

/* -------------------------------
   Logo Lockup
-------------------------------- */
function KidneyCareLogo() {
  return (
    <>
      <Text
        position={[0, 3.15, 1.4]}
        fontSize={0.85}
        letterSpacing={-0.03}
        color="#f1f5f9"
        outlineWidth={0.02}
        outlineColor="#3b82f6"
        anchorX="center"
        anchorY="middle"
      >
        KidneyCare
      </Text>

      <Text
        position={[0, 2.35, 1.4]}
        fontSize={0.26}
        letterSpacing={0.05}
        color="#cbd5e1"
        anchorX="center"
        anchorY="middle"
      >
        Real-Time Organ Viability Monitoring
      </Text>
    </>
  );
}

/* -------------------------------
   Scene
-------------------------------- */
export default function IntroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.8] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 4, 4]} intensity={1.1} />
      <directionalLight position={[-4, -2, -4]} intensity={0.4} />

      <Suspense fallback={null}>
        <KidneyModel />
        <KidneyCareLogo />
      </Suspense>

      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
