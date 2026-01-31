import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Cloud, Zap, ShieldCheck } from 'lucide-react';
import { assets } from '../constants';
import PremiumCard from '../../components/PremiumCard';

const TechnologyPage = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-40 pb-20 overflow-hidden">
                {/* Aurora Background */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-green-100/50 rounded-full blur-[120px]"
                    />
                    <div className="absolute top-[20%] -left-[10%] w-[600px] h-[600px] bg-emerald-50/50 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2 text-center lg:text-left"
                        >
                            <span className="inline-block px-4 py-1.5 bg-green-50 text-green-600 border border-green-100 rounded-full text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
                                Cutting Edge e-Mobility
                            </span>
                            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6 leading-tight tracking-tight">
                                The Tech Behind <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500 relative">
                                    Future Charging
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-green-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
                                A seamless fusion of European hardware engineering and advanced cloud-based management software, designed for the next generation of energy.
                            </p>
                        </motion.div>

                        {/* Visual Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-green-900/10 border border-white/20 bg-white/30 backdrop-blur-sm group">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent z-10" />
                                <img
                                    src={assets.partner.glass2}
                                    alt="Future Infrastructure"
                                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 mix-blend-multiply opacity-90"
                                />
                            </div>

                            {/* Decorative elements */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl flex items-center justify-center border border-white/50 z-20"
                            >
                                <Cpu className="w-12 h-12 text-green-500" />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Pillars */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <Cpu className="w-6 h-6 text-green-600" />,
                                title: "SaaS CMS",
                                desc: "Cloud-based management system for real-time station oversight and remote smart control."
                            },
                            {
                                icon: <Cloud className="w-6 h-6 text-green-600" />,
                                title: "Smart Charging",
                                desc: "Advanced algorithms for load balancing, peak shaving, and optimized energy distribution."
                            },
                            {
                                icon: <Zap className="w-6 h-6 text-green-600" />,
                                title: "Fleet Management",
                                desc: "Comprehensive tools for managing electric vehicle fleets and static energy assets."
                            },
                            {
                                icon: <ShieldCheck className="w-6 h-6 text-green-600" />,
                                title: "Reliability",
                                desc: "European standardized hardware ensuring durability, safety, and 99.9% uptime."
                            }
                        ].map((item, i) => (
                            <div key={i} className="h-full">
                                <PremiumCard className="h-full p-8">
                                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                                </PremiumCard>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* In-Depth Feature */}
            <section className="py-24 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Empowering Operators with Real-Time Intelligence</h2>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="mt-1 flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1">Data Synchronization</h4>
                                        <p className="text-slate-600">Continuous live updates between hardware and CMS, ensuring zero latency in monitoring.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="mt-1 flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1">Remote Maintenance</h4>
                                        <p className="text-slate-600">Intelligent diagnostics allow for remote fixes, reducing on-site service requirements by 70%.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="mt-1 flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1">White-Label Scalability</h4>
                                        <p className="text-slate-600">Quickly launch your own EV brand with our custom-branded mobile apps and backend solutions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 relative">
                            <div className="absolute inset-0 bg-green-600/5 blur-3xl rounded-full" />
                            <img
                                src={assets.partner.whitelabel}
                                alt="Technology Visualization"
                                className="relative z-10 w-full max-w-lg mx-auto rounded-3xl"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TechnologyPage;
