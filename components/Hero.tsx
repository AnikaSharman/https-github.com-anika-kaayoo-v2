import React from 'react';
import { ArrowRight, Zap, Shield, Globe, Menu, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import EnergySymbol from './EnergySymbol';

import { assets } from '../src/constants';

const Hero: React.FC = () => {
    return (
        <section className="relative w-full min-h-screen bg-white flex items-center justify-center overflow-hidden">

            {/* Main Glass Container - True Borderless (No Ring/Shadow) */}
            <div className="w-full h-[90vh] min-h-[800px] flex flex-col relative z-10 bg-white/60 backdrop-blur-3xl overflow-hidden">

                {/* Integrated Minimal Navbar */}
                <header className="relative z-20 flex items-center justify-between px-8 py-6 md:px-24 md:py-8">
                    <div className="flex items-center">
                        <img src={assets.logo} alt="Kaayoo Logo" className="h-10 md:h-12 w-auto object-contain" />
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        {['Solutions', 'Partners', 'Technology', 'About'].map((item) => (
                            <Link
                                key={item}
                                to={`/${item.toLowerCase()}`}
                                className="text-sm font-medium text-black/60 hover:text-black transition-colors tracking-wide uppercase"
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>

                    <button className="flex items-center gap-2 px-5 py-2 rounded-full bg-black/5 hover:bg-black/10 text-black text-sm font-medium transition-all group backdrop-blur-md">
                        Get Started
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </header>

                {/* Main Content Grid */}
                <div className="flex-1 relative w-full h-full grid grid-cols-1 md:grid-cols-12 gap-8 p-8 md:px-24 md:py-12 items-center">

                    {/* Left Column: Headlines & CTA */}
                    <div className="col-span-1 md:col-span-7 relative z-20 flex flex-col justify-center h-full">
                        <div className="space-y-10">

                            <h1 className="text-7xl md:text-9xl font-display font-medium text-black leading-[0.9] tracking-tight">
                                <motion.span
                                    className="inline-block"
                                    animate={{ x: [0, 2, -2, 0], y: [0, -4, 0, 0] }}
                                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    Powering
                                </motion.span> <br />
                                
                                <motion.span
                                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-400"
                                    animate={{ x: [0, -3, 3, 0], y: [0, 2, -2, 0] }}
                                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                                >
                                    The
                                </motion.span>{" "}
                                <motion.span
                                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-400"
                                    animate={{ x: [0, 2, -3, 0], y: [0, -3, 2, 0] }}
                                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                >
                                    Future
                                </motion.span> <br />
                                
                                <motion.span
                                    className="inline-block"
                                    animate={{ x: [0, -2, 2, 0], y: [0, 3, -3, 0] }}
                                    transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                                >
                                    of
                                </motion.span>{" "}
                                <motion.span
                                    className="inline-block"
                                    animate={{ x: [0, 3, -2, 0], y: [0, -2, 3, 0] }}
                                    transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                                >
                                    Motion.
                                </motion.span>
                            </h1>

                            <p className="text-2xl md:text-3xl text-black/60 max-w-xl font-light leading-relaxed border-l-2 border-green-500/20 pl-6">
                                State-of-the-art EV charging infrastructure designed for efficiency, durability, and seamless user experience.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Link to="/contact" className="px-12 py-6 text-xl bg-black text-white font-bold rounded-full hover:bg-gray-800 transition-all shadow-[0_5px_15px_rgba(0,0,0,0.1)] flex items-center justify-center gap-2">
                                    Book Demo
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Middle Column: Floating 3D Subject (shifted left) */}
                    <div className="col-span-1 md:col-span-5 relative z-30 h-full flex items-center justify-start md:-ml-12">
                        <div className="relative w-full max-w-xl aspect-square">
                            {/* Glow Behind */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-500/10 blur-[100px] rounded-full point-events-none"></div>

                            {/* 3D Energy Symbol */}
                            <EnergySymbol />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
