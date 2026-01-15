import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Zap, Shield, Smartphone } from 'lucide-react';
import { assets } from '../src/constants';

const features = [
    {
        title: "Intelligent Power",
        description: "Smart load balancing automatically adjusts power output to ensure maximum efficiency without overloading your grid.",
        icon: Zap,
        image: assets.product.macroFront
    },
    {
        title: "Premium Build",
        description: "Crafted from high-quality recycled polycarbonate and tempered glass, designed to withstand extreme weather conditions.",
        icon: Shield,
        image: assets.product.macroDetail
    },
    {
        title: "Connected Control",
        description: "Monitor charging status, schedule sessions, and track usage in real-time with 4G LTE and WiFi connectivity.",
        icon: Smartphone,
        image: assets.product.chargerClose
    }
];

const ProductShowcase = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeFeature, setActiveFeature] = useState(0);

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-white">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Background Dynamic Glow - Transitions with features */}
                <div className="absolute inset-0 transition-colors duration-1000 bg-slate-50" />
                <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-white to-transparent z-10" />
                <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-white to-transparent z-10" />

                <div className="relative w-full h-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">

                    {/* Left Side: Product Focus */}
                    <div className="lg:col-span-7 flex items-center justify-center p-8 relative order-2 lg:order-1 h-full">
                        <div className="relative w-full max-w-[650px] aspect-square flex items-center justify-center">

                            {/* Animated Energy Rings */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-[0.5px] border-green-500/20 rounded-full"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-8 border-[0.5px] border-emerald-500/10 rounded-full"
                            />

                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#dcfce7_0%,transparent_70%)] opacity-40" />

                            <motion.div
                                className="relative w-full h-full z-20 flex items-center justify-center"
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <motion.img
                                    key={activeFeature}
                                    initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
                                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    src={features[activeFeature].image}
                                    className="max-w-full max-h-full object-contain"
                                    style={{ filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.15))" }}
                                    alt="Smart Charger"
                                />
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Side: Spacer for Content Scroll */}
                    <div className="lg:col-span-5 hidden lg:block" />
                </div>
            </div>

            {/* Content Layers */}
            <div className="relative z-20 max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 pointer-events-none">
                <div className="lg:col-span-7" />

                <div className="lg:col-span-5 flex flex-col">
                    {features.map((feature, index) => (
                        <div key={index} className="h-screen flex items-center p-8 lg:p-0 pointer-events-auto">
                            <motion.div
                                onViewportEnter={() => setActiveFeature(index)}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ margin: "-40% 0px -40% 0px", amount: 0.5 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="relative p-12 bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[3rem] shadow-2xl shadow-green-900/5 max-w-sm"
                            >
                                <div className="absolute -top-6 -left-6 w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
                                    <feature.icon className="w-8 h-8" />
                                </div>

                                <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 mb-4 block">
                                    Capability 0{index + 1}
                                </span>

                                <h3 className="text-4xl font-display font-medium text-slate-900 mb-6 leading-tight uppercase">
                                    {feature.title}
                                </h3>

                                <p className="text-lg text-slate-500 font-light leading-relaxed">
                                    {feature.description}
                                </p>

                                <div className="mt-8 h-[2px] w-12 bg-green-500" />
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
