import React from 'react';
import { Canvas } from '@react-three/fiber';
import {
    PresentationControls,
    Environment,
    Float,
    ContactShadows,
    SpotLight,
    Text,
    Image,
    Billboard
} from '@react-three/drei';
import { assets } from '../src/constants';

const Charger = () => {
    return (
        <group>
            {/* 1. The Reference Image as a 3D Plane 
                The image has a white background in the screenshot, so typically we'd use transparency.
                However, for "realism" requested by user, we show the full cutout if possible.
                Since it's a raw screenshot, we display it as a high-quality billboard.
            */}
            <Image
                url={assets.chargerRef}
                scale={[3, 5]}
                position={[0, 0, 0]}
                transparent
                opacity={1}
            />

            {/* 2. Branding Override 
                Positioning "KAAYOO" text exactly over "VOLTFLOW" on the image.
                Coordinates estimated based on standard charger layout; adjustments might be needed.
            */}
            <group position={[-0.2, 1.2, 0.1]}>
                {/* Background patch to hide "VOLTFLOW" */}
                <mesh position={[0, 0, -0.01]}>
                    <planeGeometry args={[0.8, 0.2]} />
                    <meshBasicMaterial color="#ffffff" /> {/* Matching the white casing */}
                </mesh>

                {/* The New Brand Name */}
                <Text
                    fontSize={0.15}
                    color="#404040"
                    anchorX="center"
                    anchorY="middle"
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    letterSpacing={0.05}
                >
                    KAAYOO
                </Text>
            </group>

        </group>
    );
};

const ChargerModel: React.FC = () => {
    return (
        <div className="w-full h-full min-h-[500px] relative z-20">
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <ambientLight intensity={1} />
                <SpotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={0.5} />

                {/* Environment adds subtle reflections to the text if we used standard material, 
                    but here importantly it lights the scene consistently */}
                <Environment preset="city" />

                <PresentationControls
                    global
                    config={{ mass: 2, tension: 500 }}
                    snap={{ mass: 4, tension: 1500 }}
                    rotation={[0, 0, 0]}
                    polar={[-0.1, 0.1]}
                    azimuth={[-0.1, 0.1]}
                >
                    <Float rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.05, 0.05]}>
                        <Charger />
                    </Float>
                </PresentationControls>

                {/* Shadow to ground it */}
                <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="black" />
            </Canvas>
        </div>
    );
};

export default ChargerModel;
