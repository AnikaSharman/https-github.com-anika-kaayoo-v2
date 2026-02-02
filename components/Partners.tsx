import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Truck, Briefcase, Zap, ArrowRight, CheckCircle2, Globe, Users, Building2 } from 'lucide-react';
import { assets } from '../src/constants';

const Partners = () => {
    const types = [
        {
            title: "Strategic Partnership",
            category: "Collaborate",
            description: "Collaboration is fundamental for advancing sustainable development goals. whether you're seeking a profit-sharing partnership or a customized collaboration model, we are committed to finding the perfect fit.",
            icon: <Handshake className="w-6 h-6" />,
            features: ["Flexibility & Scalability", "Innovation Sharing", "Access New Markets"]
        },
        {
            title: "Commercial Agency",
            category: "Distribute",
            description: "Become the sole distributor of our cutting-edge EV charging solutions in your area/city/country. Enjoy unique advantages and dedicated support as our exclusive agent.",
            icon: <Briefcase className="w-6 h-6" />,
            features: ["Guaranteed Exclusivity", "Stronger Client Relations", "Better Resource Allocation"]
        },
        {
            title: "Supply Chain",
            category: "Supply",
            description: "Developing a relationship with us as your trusted supplier can bring significant advantages. We consistently deliver top-notch products meeting clients' expectations.",
            icon: <Truck className="w-6 h-6" />,
            features: ["Proven Reliability", "Predictable Quality", "Supply Stability"]
        },
        {
            title: "Service Provider",
            category: "Grow",
            description: "Expand market opportunities and capitalize on the growing need for EV-related services. Stay ahead with state-of-the-art technology and unlock new revenue streams.",
            icon: <Zap className="w-6 h-6" />,
            features: ["Expanding Market Ops", "Cutting-edge Tech", "Sustainable Growth"]
        },
        {
            title: "Charge Point Operator",
            category: "Operate",
            description: "Partner with us as a CPO and take advantage of the booming EV industry. Benefit from multiple revenue streams including pay-per-use and subscriptions.",
            icon: <Globe className="w-6 h-6" />,
            features: ["Innovative Solutions", "Revenue Opportunities", "Support & Training"]
        },
        {
            title: "White-Label",
            category: "Brand",
            description: "Play our solutions under your Brand Name! Expand product offerings without significant investment in development. We produce, you rebrand.",
            icon: <Building2 className="w-6 h-6" />,
            features: ["Quick Market Entry", "Brand Enhancement", "Focus on Core Competencies"]
        }
    ];

    const steps = [
        { num: "01", title: "Registration", desc: "Explore partnership opportunities! Submit a form to express interest and receive details." },
        { num: "02", title: "Verification", desc: "After signing the agreement, expect a quick email verification step to ensure a secure journey." },
        { num: "03", title: "Onboarding", desc: "You're officially our partner! Explore opportunities and find Charge Point Operators to connect with." }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section className="w-full flex justify-center bg-white pt-[164px] pb-0">
            <div className="w-full bg-slate-50/50 p-0 overflow-hidden relative border-y border-slate-100">
                {/* Background Decorative Elements */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[1500px] h-[800px] bg-green-50/50 rounded-[100%] blur-[120px] pointer-events-none"
                />

                <div className="relative z-10">

                    {/* Header */}
                    <div className="text-center max-w-5xl mx-auto mb-16">

                        <h2 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-8 uppercase leading-tight tracking-tight">
                            Toward Changing <span className="text-green-600">The Game</span>
                        </h2>
                        <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed mb-10 max-w-4xl mx-auto">
                            We are specialising in EV Charging Solutions and are always looking for innovative and mutually beneficial partnerships.
                            Partnering with us means gaining access to innovative solutions, supply stability, predictable quality, and unique expertise.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-slate-900 uppercase tracking-widest">
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> Be Flexible to Choose</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> Get Full Control</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> Market Your Name</span>
                        </div>
                    </div>

                    {/* Premium Glass Bento Grid Layout */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32 max-w-7xl mx-auto"
                    >
                        {/* 1. Strategic Partnership - Large Feature Card (Col 1-2) */}
                        <motion.div
                            variants={itemVariants}
                            className="lg:col-span-2 group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 hover:border-green-500/30 transition-all duration-500 shadow-xl h-[400px]"
                        >
                            {/* Background Image with Overlay */}
                            <div className="absolute inset-0 z-0">
                                <img src={assets.partner.glass1} alt="Strategic Crystal" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-60 mix-blend-multiply" />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                            </div>

                            {/* Icon - Top Left */}
                            <div className="absolute top-8 left-8 z-20">
                                <div className="p-3 bg-green-50/90 backdrop-blur-md rounded-xl border border-green-100 text-green-600 shadow-sm">
                                    {types[0].icon}
                                </div>
                            </div>

                            {/* Content Box - Bottom Floating */}
                            <div className="absolute bottom-8 left-8 right-8 z-20">
                                <div className="bg-white/60 backdrop-blur-xl p-6 rounded-[2rem] border border-white/50 shadow-sm max-w-lg">
                                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-3 tracking-tight">{types[0].title}</h3>
                                    <p className="text-slate-700 text-base leading-relaxed font-medium mb-4 line-clamp-2">
                                        {types[0].description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {types[0].features.map((f, i) => (
                                            <span key={i} className="px-2.5 py-1 rounded-full bg-white/70 border border-green-200 text-[10px] font-bold uppercase text-green-700 tracking-wider backdrop-blur-sm">
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* 2. Visual Vertical - Abstract Data Flow (Col 3) */}
                        <motion.div
                            variants={itemVariants}
                            className="lg:col-span-1 hidden lg:block group relative overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-200 shadow-lg"
                        >
                            <img src={assets.partner.glass2} alt="Data Flow" className="w-full h-full object-cover opacity-100 group-hover:scale-110 transition-transform duration-700 mix-blend-multiply" />
                            <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-transparent" />

                            {/* Content Box - Bottom */}
                            <div className="absolute bottom-6 left-6 right-6 z-20">
                                <div className="bg-white/60 backdrop-blur-xl p-6 rounded-[2rem] border border-white/50 shadow-sm">
                                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-700 mb-2 block">Technology</span>
                                    <div className="text-2xl font-display font-bold text-slate-900 leading-tight">Next-Gen<br />Infrastructure</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* 3. Commercial Agency - Glass Card -> NOW IMAGE STACK */}
                        <motion.div
                            variants={itemVariants}
                            className="group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 hover:border-green-500/30 transition-all duration-500 shadow-lg h-[320px]"
                        >
                            {/* Background Image - Unique Asset */}
                            <div className="absolute inset-0 z-0">
                                <img src={assets.partner.commercial} alt="Commercial Agency" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 mix-blend-multiply" />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                            </div>

                            {/* Icon */}
                            <div className="absolute top-8 left-8 z-20">
                                <div className="p-3 bg-green-50/90 backdrop-blur-md rounded-xl border border-green-100 text-green-600 shadow-sm">
                                    {types[1].icon}
                                </div>
                            </div>

                            {/* Content Box - Bottom Floating */}
                            <div className="absolute bottom-6 left-6 right-6 z-20">
                                <div className="bg-white/60 backdrop-blur-xl p-5 rounded-[1.5rem] border border-white/50 shadow-sm">
                                    <h3 className="text-lg font-display font-bold text-slate-900 mb-2">{types[1].title}</h3>
                                    <p className="text-slate-700 text-sm leading-relaxed font-medium line-clamp-2">{types[1].description}</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* 4. White Label - Glass Card -> NOW IMAGE STACK */}
                        <motion.div
                            variants={itemVariants}
                            className="group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 hover:border-green-500/30 transition-all duration-500 shadow-lg h-[320px]"
                        >
                            {/* Background Image - Unique Asset */}
                            <div className="absolute inset-0 z-0">
                                <img src={assets.partner.whitelabel} alt="White Label" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-50 mix-blend-multiply" />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                            </div>

                            {/* Icon */}
                            <div className="absolute top-8 left-8 z-20">
                                <div className="p-3 bg-white/90 backdrop-blur-md rounded-xl border border-slate-100 text-slate-900 shadow-sm">
                                    {types[5].icon}
                                </div>
                            </div>

                            {/* Content Box - Bottom Floating */}
                            <div className="absolute bottom-6 left-6 right-6 z-20">
                                <div className="bg-white/60 backdrop-blur-xl p-5 rounded-[1.5rem] border border-white/50 shadow-sm">
                                    <h3 className="text-lg font-display font-bold text-slate-900 mb-2">{types[5].title}</h3>
                                    <p className="text-slate-700 text-sm leading-relaxed font-medium line-clamp-2">{types[5].description}</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* 5. CPO - Feature Card with Sphere (Col 3 or span) */}
                        <motion.div
                            variants={itemVariants}
                            className="group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 p-0 shadow-lg h-[320px]"
                        >
                            {/* Sphere Image - Fixed Visibility & Position */}
                            <div className="absolute inset-0 z-0 flex items-center justify-center p-8 pb-32">
                                <img src={assets.partner.glass3} alt="Global Sphere" className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl group-hover:scale-110 transition-transform duration-700" />
                            </div>

                            {/* Icon */}
                            <div className="absolute top-8 left-8 z-20">
                                <div className="p-3 bg-emerald-50/90 backdrop-blur-md rounded-xl w-fit text-emerald-600 border border-emerald-100 shadow-sm">
                                    {types[4].icon}
                                </div>
                            </div>

                            {/* Content Box - Absolute Bottom */}
                            <div className="absolute bottom-6 left-6 right-6 z-20">
                                <div className="bg-white/60 backdrop-blur-xl p-5 rounded-[1.5rem] border border-white/50 shadow-sm">
                                    <h3 className="text-lg font-display font-bold text-slate-900 mb-2">{types[4].title}</h3>
                                    <p className="text-slate-700 text-sm leading-relaxed font-medium line-clamp-2">{types[4].description}</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* 6. Service Provider */}
                        <motion.div
                            variants={itemVariants}
                            className="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-green-50 to-white border border-green-100 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm"
                        >
                            <div className="flex items-start gap-6">
                                <div className="p-4 bg-green-600 rounded-2xl shadow-lg shadow-green-200 text-white shrink-0">
                                    {types[3].icon}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">{types[3].title}</h3>
                                    <p className="text-slate-600 max-w-xl">{types[3].description}</p>
                                </div>
                            </div>
                            <button className="px-8 py-3 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 text-sm font-bold uppercase tracking-widest transition-all shadow-sm">
                                Explore Services
                            </button>
                        </motion.div>

                    </motion.div>

                    {/* Process Section - Dark Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-white overflow-hidden relative shadow-2xl"
                    >
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
                            <div className="lg:w-5/12 text-center lg:text-left">
                                <h3 className="font-display text-4xl md:text-5xl font-bold mb-6 uppercase leading-tight">Join our Worldwide <br /> <span className="text-green-500">Partnership</span> Initiative</h3>
                                <p className="text-slate-400 mb-10 leading-relaxed text-lg font-light">Unlocking global potential through strategic collaboration. We proudly partner with local entities to seamlessly manage operations in every country.</p>
                                <motion.a
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    href="#contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full transition-all shadow-[0_10px_30px_rgba(22,163,74,0.3)] w-full sm:w-auto uppercase tracking-wide text-sm"
                                >
                                    Register Now
                                </motion.a>
                            </div>

                            <div className="lg:w-7/12 w-full">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                    {steps.map((step, sIdx) => (
                                        <motion.div
                                            key={sIdx}
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.2 + (sIdx * 0.15) }}
                                            className="relative flex flex-col items-center lg:items-start text-center lg:text-left"
                                        >
                                            {sIdx !== steps.length - 1 && (
                                                <div className="hidden md:block absolute top-10 left-1/2 w-full h-[2px] bg-slate-800 -z-10"></div>
                                            )}
                                            <div className="w-20 h-20 rounded-3xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-3xl font-display font-bold text-green-500 mb-8 relative z-10 shadow-xl">
                                                {step.num}
                                            </div>
                                            <h4 className="text-xl font-bold mb-3 uppercase tracking-wide">{step.title}</h4>
                                            <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Partners;