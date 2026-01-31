import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Leaf, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assets } from '../src/constants';

const About = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

    const features = [
        {
            id: "01",
            icon: <Leaf className="w-6 h-6" />,
            title: "Enhance Your Business",
            subtitle: "Strategic Growth",
            description: "We assist you in effectively entering new markets, expanding your operations, or crafting a strategic approach aligned with the evolving ecosystem and mobility trends.",
            image: assets.sustainability,
            stat: <><span className="inline-flex items-start"><span>100</span><span className="inline-block transform scale-y-125 origin-top">%</span></span> Growth</>,
            align: "left",
            parallax: y1
        },
        {
            id: "02",
            icon: <Zap className="w-6 h-6" />,
            title: "Streamline User Experience",
            subtitle: "Seamless Interaction",
            description: "We simplify and secure interactions with your partners, ensuring a smooth and seamless experience for end users.",
            image: assets.ux,
            stat: "Seamless UX",
            align: "right",
            parallax: y1
        },
        {
            id: "03",
            icon: <Globe className="w-6 h-6" />,
            title: "Connect to the Ecosystem",
            subtitle: "Instant Integration",
            description: "We enable seamless partner integration, allowing any organisation to effortlessly expand its services and connect to the EV charging ecosystem instantly.",
            image: assets.network,
            stat: "Global Connect",
            align: "left",
            parallax: y1
        }
    ];

    return (
        <section ref={containerRef} className="bg-white relative pt-32 pb-32 overflow-hidden">
            {/* Premium Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#f0fdf4_0%,transparent_50%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Scaled Content Container */}
                <div style={{ zoom: '78%' }}>
                    {/* Header Branding */}
                    <div className="mb-20">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-6"
                        >
                            <div className="w-12 h-[2px] bg-green-600" />
                            <span className="text-sm font-bold uppercase tracking-[0.3em] text-green-700">The Power of Engineering</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-display font-medium text-slate-900 leading-[1.1] tracking-tight uppercase"
                        >
                            GERMAN PRECISION.<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">GLOBAL IMPACT.</span>
                        </motion.h2>
                    </div>

                    {/* About Bento Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[800px]">

                        {/* Main Hero Card - Left (Col 7) */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7 relative rounded-[3rem] overflow-hidden group shadow-2xl shadow-green-900/5 bg-slate-100"
                        >
                            <img src={features[0].image} alt="Sustainability" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            <div className="absolute bottom-12 left-12 right-12">
                                <div className="p-10 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] shadow-2xl">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center text-white">
                                            <Leaf className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-3xl text-white font-display font-bold uppercase">{features[0].title}</h3>
                                    </div>
                                    <p className="text-slate-200 text-lg leading-relaxed mb-8 opacity-90">
                                        {features[0].description}
                                    </p>
                                    <div className="flex items-center gap-6 border-t border-white/10 pt-8">
                                        <div>
                                            <div className="text-4xl font-display font-bold text-white leading-none">100%</div>
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-green-400 mt-2">Strategic Growth</div>
                                        </div>
                                        <div className="w-px h-10 bg-white/10" />
                                        <Link to="/technology" className="flex items-center gap-2 text-white font-bold group/btn">
                                            Explore More <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Stack (Col 5) */}
                        <div className="lg:col-span-12 lg:hidden h-px bg-slate-100 my-8" />

                        <div className="lg:col-span-5 flex flex-col gap-8">

                            {/* Upper Right Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="flex-1 relative rounded-[3rem] overflow-hidden group border border-slate-700 bg-slate-900 shadow-xl"
                            >
                                <img src={features[1].image} alt="UX" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] shadow-xl">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-900/20">
                                                <Zap className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-xl text-white font-display font-bold uppercase">{features[1].title}</h3>
                                        </div>
                                        <p className="text-slate-300 text-sm leading-relaxed mb-4">
                                            {features[1].description}
                                        </p>
                                        <div className="flex items-center justify-between border-t border-white/10 pt-4">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">02 / Seamless UX</span>
                                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-900 group-hover:scale-110 transition-all">
                                                <ArrowRight size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Lower Right Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="flex-1 relative rounded-[3rem] overflow-hidden group bg-slate-900 shadow-2xl"
                            >
                                <img src={features[2].image} alt="Network" className="w-full h-full object-cover absolute inset-0 opacity-60 mix-blend-overlay transition-transform duration-1000 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,#166534_0%,transparent_50%)] opacity-40" />

                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] shadow-xl">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center text-white">
                                                <Globe className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-xl text-white font-display font-bold uppercase">{features[2].title}</h3>
                                        </div>
                                        <p className="text-white/60 text-sm leading-relaxed mb-4">
                                            {features[2].description}
                                        </p>
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className="w-6 h-6 rounded-full border border-slate-900 bg-slate-800" />
                                            ))}
                                            <div className="w-6 h-6 rounded-full border border-slate-900 bg-green-600 flex items-center justify-center text-[8px] text-white font-bold">+2k</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </div>

                {/* Bottom Trust Stats - KEPT AT 100% ZOOM */}
                <div style={{ zoom: '100%' }} className="mt-10 pt-10 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-12">
                    {[
                        { label: "Energy Delivered", value: "12.5M", sub: "kWh" },
                        { label: "Uptime Reliability", value: "99.9", sub: "%" },
                        { label: "Global Partners", value: "200", sub: "+" },
                        { label: "Standards Compliant", value: "EU", sub: "ISO" }
                    ].map((stat, i) => (
                        <div key={i} className="text-center">
                            <div className="text-4xl font-display font-bold text-slate-900 justify-center flex">
                                {stat.value}<span className="text-green-600 text-xl ml-1">{stat.sub}</span>
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mt-2">{stat.label}</div>
                        </div>
                    ))}
                </div>

            </div >
        </section >
    );
};

export default About;