import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Cloud, Zap, ShieldCheck, Globe, Smartphone, Server, Radio, Lock, ArrowRight, Layout, BarChart, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assets } from '../constants';
import PremiumCard from '../../components/PremiumCard';

const TechnologyPage = () => {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

    return (
        <div className="bg-white min-h-screen font-sans text-slate-900 selection:bg-green-100 selection:text-green-900">

            {/* HER0 SECTION: Full Bleed "Apple Style" */}
            <section className="relative w-full h-screen min-h-[800px] flex flex-col justify-center items-center overflow-hidden bg-black">

                {/* Background Image with subtle movement */}
                <div className="absolute inset-0 z-0 opacity-80">
                    <motion.img
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        src={assets.images.techHeroV3}
                        alt="Advanced EV Charging Connector"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 text-center max-w-5xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        <h1 className="text-6xl md:text-9xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 mb-6 drop-shadow-2xl">
                            Future Charging.
                        </h1>
                        <p className="text-xl md:text-3xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
                            Engineered for the next generation of e-mobility. <br className="hidden md:block" />
                            <span className="text-green-400">Power. Intelligence. Speed.</span>
                        </p>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">Explore System</span>
                    <div className="w-px h-16 bg-gradient-to-b from-green-500 to-transparent" />
                </motion.div>
            </section>

            {/* INTRO: The Platform */}
            <section className="py-32 md:py-48 px-6 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-green-600 font-bold tracking-widest uppercase text-sm mb-6 block"
                    >
                        The Architecture
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 mb-12 leading-tight"
                    >
                        A unified ecosystem designed for <span className="text-slate-400">unlimited scale.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light"
                    >
                        From the hardware grid to the cloud-native management layer, every component is built to perform in the most demanding environments.
                    </motion.p>
                </div>
            </section>

            {/* FEATURE 1: SCMS (Glassmorphism + Large Visual) */}
            <section className="py-24 bg-slate-50 border-y border-slate-200 overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
                        {/* Text Content */}
                        <div className="lg:w-1/2">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
                                    <Cloud className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">SCMS Cloud</h3>
                            </div>
                            <h2 className="text-5xl md:text-7xl font-semibold text-slate-900 mb-8 tracking-tighter">Total Control.</h2>
                            <p className="text-lg text-slate-600 mb-12 leading-relaxed max-w-md">
                                Real-time telemetry from every charging point. Manage pricing, user access, and load balancing from a beautiful, responsive dashboard.
                            </p>

                            <div className="grid grid-cols-2 gap-8 md:gap-12">
                                <div>
                                    <h4 className="font-bold text-slate-900 text-3xl mb-1">99.9%</h4>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Uptime SLA</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-3xl mb-1">50ms</h4>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Latency</p>
                                </div>
                            </div>
                        </div>

                        {/* Visual */}
                        <motion.div
                            style={{ opacity, scale }}
                            ref={targetRef}
                            className="lg:w-1/2 relative w-full"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 blur-3xl opacity-50 rounded-full" />
                            <img
                                src={assets.images.scmsDetailed}
                                alt="SCMS Dashboard"
                                className="relative z-10 w-full rounded-2xl shadow-2xl border border-white/50 backdrop-blur-xl"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FEATURE 2 & 3: Z-Pattern Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-7xl space-y-32">

                    {/* Roaming Section */}
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
                        <div className="lg:w-1/2 pl-0 lg:pl-12">
                            <Globe className="w-12 h-12 text-blue-600 mb-8" />
                            <h2 className="text-4xl md:text-6xl font-semibold text-slate-900 mb-6 tracking-tight">Global Roaming</h2>
                            <p className="text-xl text-slate-500 mb-8 font-light">
                                Connect to the world. OCPI 2.2 compliance means your chargers are instantly visible to millions of drivers across essentially all major networks.
                            </p>
                            <Link to="/contact" className="text-blue-600 font-bold hover:underline decoration-2 underline-offset-4 flex items-center gap-2">
                                Integration Specs <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <PremiumCard className="p-8 bg-slate-50 group hover:shadow-xl transition-all duration-500">
                                <img src={assets.images.roamingDetailed} alt="Roaming Map" className="w-full rounded-lg shadow-sm group-hover:scale-[1.02] transition-transform duration-500" />
                            </PremiumCard>
                        </div>
                    </div>

                    {/* App Section */}
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2 pr-0 lg:pr-12">
                            <Smartphone className="w-12 h-12 text-purple-600 mb-8" />
                            <h2 className="text-4xl md:text-6xl font-semibold text-slate-900 mb-6 tracking-tight">Driver Experience</h2>
                            <p className="text-xl text-slate-500 mb-8 font-light">
                                A native iOS and Android experience that feels magical. One-tap payments, precise route planning, and real-time charging status.
                            </p>
                            <Link to="/solutions/app" className="text-purple-600 font-bold hover:underline decoration-2 underline-offset-4 flex items-center gap-2">
                                view App Showcase <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="lg:w-1/2 w-full flex justify-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-purple-500/20 blur-[100px] rounded-full" />
                                <img src={assets.images.mobileAppDetailed} alt="App Screens" className="relative z-10 w-full max-w-sm drop-shadow-2xl" />
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* GRID SPECS: Tech Specs */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-slate-800 pt-12">
                        {[
                            { icon: <Zap className="text-yellow-400" />, title: "Smart Energy", desc: "Dynamic Load Balancing & Peak Shaving algorithms." },
                            { icon: <ShieldCheck className="text-green-400" />, title: "Bank-Grade Security", desc: "End-to-end encryption & PCI-DSS compliance." },
                            { icon: <BarChart className="text-blue-400" />, title: "Data Analytics", desc: "Predictive maintenance & utilization heatmaps." }
                        ].map((item, i) => (
                            <div key={i} className="group">
                                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:bg-slate-700 transition-colors">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TechnologyPage;
