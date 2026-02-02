import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
    PresentationControls,
    Environment,
    Float,
    ContactShadows,
    SpotLight,
    Sparkles,
    Center
} from '@react-three/drei';
import * as THREE from 'three';

const BoltGeometry = () => {
    // Define a Sharper, Classic Lightning Bolt Shape
    const shape = useMemo(() => {
        const s = new THREE.Shape();
        // Start Top Right
        s.moveTo(0.6, 2.2);
        // Diagonal Down Left
        s.lineTo(-0.8, 0.2);
        // Shelf In
        s.lineTo(-0.1, 0.2);
        // Diagonal Down to Tip
        s.lineTo(-0.6, -2.2);

        // Upwards Return Path
        // Diagonal Up Right
        s.lineTo(1.0, -0.2);
        // Shelf Out
        s.lineTo(0.3, -0.2);
        // Back to Start
        s.lineTo(0.6, 2.2);
        return s;
    }, []);

    const extrudeSettings = useMemo(() => ({
        depth: 0.4,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 8 // Smoother edges
    }), []);

    return (
        <extrudeGeometry args={[shape, extrudeSettings]} />
    );
};

const SharpBolt = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            // Crisp, steady rotation
            meshRef.current.rotation.y = t * 0.8;

            // Subtle "Power Pulse" usage opacity or emissive intensity
            const pulse = 1 + Math.sin(t * 4) * 0.2;
            (meshRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
        }
    });

    return (
        <Center>
            <mesh ref={meshRef}>
                <BoltGeometry />
                {/* 
                    Premium "Electric Blue" Metallic Look 
                    - Metalness 1.0 (Chrome)
                    - Roughness 0.1 (Shiny but not mirror-perfect)
                    - Emissive (Glowing from within/edges)
                */}
                <meshStandardMaterial
                    color="#14532d"       // Deep Forest Green for max contrast
                    emissive="#15803d"    // Darker emissive to not wash out
                    emissiveIntensity={0.5} // Lower intensity to keep definition
                    metalness={1}
                    roughness={0.2}       // Less perfect mirror, more visible surface
                />
            </mesh>
        </Center>
    );
};

const EnergySymbol: React.FC = () => {
    return (
        <div className="w-full h-full min-h-[400px] md:min-h-[600px] relative z-20 fade-in-scale flex items-center justify-center">
            {/* 
               Aggressive Optimization:
               1. REMOVED <Environment /> (Network bottleneck). Replaced with local lights.
               2. Baked Shadows (frames=1) to stop re-rendering shadows every frame.
            */}
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 40 }}>
                <React.Suspense fallback={null}>
                    {/* Replicating "Shiny" look without downloading an HDRI */}
                    <ambientLight intensity={0.8} />
                    <hemisphereLight intensity={0.5} groundColor="#000000" />

                    {/* Key Light - Increased for definition */}
                    <SpotLight position={[10, 10, 10]} angle={0.3} penumbra={0.5} intensity={6} color="#ffffff" castShadow />
                    {/* Fill Light (Green) - Darker */}
                    <SpotLight position={[-10, -10, 5]} angle={0.3} penumbra={0.5} intensity={3} color="#166534" />
                    {/* Rim Light (Simulate Reflection) - Sharp contrast */}
                    <SpotLight position={[0, 5, -5]} angle={0.5} penumbra={1} intensity={8} color="#4ade80" />

                    <PresentationControls
                        global
                        config={{ mass: 2, tension: 500 }}
                        snap={true}
                        rotation={[0, 0, 0]}
                        polar={[-Math.PI / 6, Math.PI / 6]}
                        azimuth={[-Math.PI / 4, Math.PI / 4]}
                    >
                        <Float
                            rotationIntensity={0.2}
                            floatIntensity={1.5}
                            floatingRange={[-0.1, 0.1]}
                            speed={3}
                        >
                            <SharpBolt />

                            <Sparkles
                                count={250}
                                scale={20}
                                size={5}
                                speed={0.05}
                                opacity={0.9}
                                color="#22c55e"
                            />
                        </Float>
                    </PresentationControls>

                    {/* Optimized Shadows: Darker shadow for grounding on white */}
                    <ContactShadows frames={1} resolution={512} scale={15} blur={1.5} opacity={0.6} far={10} color="#052e16" />
                </React.Suspense>
            </Canvas>
        </div>
    );
};

export default EnergySymbol;
