import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Truck, Briefcase, Zap, Globe, Building2, CheckCircle2, ArrowRight, ShieldCheck, Rocket } from 'lucide-react';
import { assets } from '../src/constants';

const PartnersRedesign = () => {
    // 1. Partner Types Data (Extracted from source)
    const types = [
        {
            title: "Strategic Partnership",
            category: "Collaborate",
            description: "A high-level collaboration leveraging collective strengths for innovation. Whether you're seeking a profit-sharing partnership or a customized collaboration model, we are committed to finding the perfect fit.",
            icon: <Handshake className="w-6 h-6" />,
            features: ["Flexibility & Scalability", "Innovation Sharing", "Access New Markets"],
            image: assets.partner.glass1, // Crystal Nodes
            colSpan: "lg:col-span-2",
            theme: "field"
        },
        {
            title: "Next-Gen Infrastructure",
            category: "Technology",
            description: "Developing a relationship with us as your trusted technology supplier brings significant advantages. We consistently deliver top-notch products meeting clients' expectations.",
            icon: <Zap className="w-6 h-6" />,
            features: ["Proven Reliability", "Predictable Quality", "Supply Stability"],
            image: assets.partner.glass2, // Glass Grid
            colSpan: "lg:col-span-1",
            theme: "tech"
        },
        {
            title: "Charge Point Operator",
            category: "Operate",
            description: "Partner with us as a CPO and take advantage of the booming EV industry. Benefit from multiple revenue streams including pay-per-use and subscriptions. We ensure reliable and accessible charging services.",
            icon: <Globe className="w-6 h-6" />,
            features: ["Innovative Solutions", "Revenue Opportunities", "Support & Training"],
            image: assets.partner.glass3, // Network Orb
            colSpan: "lg:col-span-1",
            theme: "cpo"
        },
        {
            title: "Service Provider",
            category: "Grow",
            description: "Expand market opportunities and capitalize on the growing need for EV-related services. Focused on entities providing high-quality services to expand the Kaayoo network.",
            icon: <Rocket className="w-6 h-6" />,
            features: ["Expanding Market Ops", "Cutting-edge Tech", "Sustainable Growth"],
            image: assets.partner.abstract3, // Glass Gears
            colSpan: "lg:col-span-2",
            theme: "growth"
        },
        {
            title: "White-Label Solution",
            category: "Brand",
            description: "Play our solutions under your Brand Name! Expand product offerings without significant investment in development. We produce, you rebrand.",
            icon: <Building2 className="w-6 h-6" />,
            features: ["Quick Market Entry", "Brand Enhancement", "Focus on Core Competencies"],
            image: assets.partner.whitelabel, // Glass Cards
            colSpan: "lg:col-span-1", // Standard
            theme: "white-label"
        },
        {
            title: "Commercial Agency",
            category: "Distribute",
            description: "Become the sole distributor of our cutting-edge EV charging solutions in your area, city, or country. Enjoy unique advantages and dedicated support as our exclusive agent.",
            icon: <Briefcase className="w-6 h-6" />,
            features: ["Guaranteed Exclusivity", "Stronger Client Relations", "Better Resource Allocation"],
            image: assets.partner.commercial, // Growth Crystal
            colSpan: "lg:col-span-2", // Wide for visual balance in last row could be interesting, or keep standard 1
            theme: "commercial"
        }
    ];

    // 2. Process Steps Data
    const steps = [
        { num: "01", title: "Registration", desc: "Explore partnership opportunities! Submit a form to express interest and receive partner portal details.", icon: <ArrowRight /> },
        { num: "02", title: "Verification", desc: "After signing the agreement, expect a quick email verification step and validation to ensure a secure journey.", icon: <ShieldCheck /> },
        { num: "03", title: "Onboarding", desc: "You're officially our partner! Explore opportunities and find Charge Point Operators to connect with.", icon: <Rocket /> }
    ];

    return (
        <div className="w-full bg-slate-50 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-[1000px] bg-gradient-to-b from-white to-slate-50 z-0" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[800px] bg-green-100/40 rounded-[100%] blur-[120px] pointer-events-none z-0" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 pt-32">

                {/* 1. HERO HEADER */}
                <div className="text-center mb-24">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-green-100/80 border border-green-200 text-green-700 font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-sm">
                        Partner Ecosystem
                    </span>
                    <h1 className="font-display text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight">
                        Toward Changing <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">The Game</span>
                    </h1>

                    {/* Key Pillars */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-8">
                        {["Toward Achieving Goals", "Be Flexible to Choose", "Get Full Control", "Market Your Name"].map((pillar, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wide bg-white/50 px-4 py-2 rounded-full border border-slate-200/50 backdrop-blur-sm">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                {pillar}
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2. INTRO & VALUE PROP */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center mb-32">
                    <div className="lg:col-span-5">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
                            Why Partner with Us?
                        </h2>
                        <div className="space-y-4">
                            {[
                                "Flexibility & Scalability",
                                "Innovation & Knowledge Sharing",
                                "Access New Markets",
                                "Speed to Market"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span className="text-slate-700 font-medium text-lg">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-7">
                        <p className="text-lg text-slate-600 leading-relaxed">
                            Our alliance options include profit partnerships and a variety of other collaboration models designed to facilitate mutual growth and success.
                            Whether you operate in the automotive industry, real estate, or any other sector, we are dedicated to establishing strong, sustainable relationships.
                            With our EV charging solutions, we aim to revolutionize the electric mobility landscape.
                        </p>
                    </div>
                </div>

                {/* 3. BENTO GRID LAYOUT */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(340px,auto)] mb-32">
                    {types.map((type, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`${type.colSpan} group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 hover:border-green-500/30 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500 flex flex-col`}
                        >
                            {/* Card Background Image */}
                            <div className="absolute inset-0 z-0">
                                <img
                                    src={type.image}
                                    alt={type.title}
                                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/40 to-transparent" />
                            </div>

                            {/* Floating Icon */}
                            <div className="absolute top-6 left-6 z-20">
                                <div className="p-3 bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 text-slate-900 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    {type.icon}
                                </div>
                            </div>

                            {/* Category Badge */}
                            <div className="absolute top-6 right-6 z-20">
                                <span className="px-3 py-1 bg-slate-900/5 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-700 border border-white/20">
                                    {type.category}
                                </span>
                            </div>

                            {/* Content (Pushed to bottom) */}
                            <div className="mt-auto relative z-20 p-8 pt-32">
                                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3 group-hover:text-green-700 transition-colors">
                                    {type.title}
                                </h3>
                                <p className="text-slate-600 mb-6 font-medium leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
                                    {type.description}
                                </p>

                                {/* Features Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {type.features.map((feature, fIdx) => (
                                        <span key={fIdx} className="px-2.5 py-1 rounded-lg bg-green-50/80 border border-green-100 text-green-700 text-xs font-bold uppercase tracking-wide backdrop-blur-sm">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 4. PROCESS SECTION (Dark Mode) */}
                <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden text-white shadow-2xl">
                    {/* Decorative Backgrounds */}
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2" />

                    <div className="relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                            {/* Header */}
                            <div>
                                <h3 className="text-sm font-bold text-green-400 uppercase tracking-widest mb-4">The Journey</h3>
                                <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                                    Join our Worldwide <br />
                                    <span className="text-green-500">Partnership</span> Initiative
                                </h2>
                                <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-md">
                                    Unlocking global potential through strategic collaboration. We proudly partner with local entities to seamlessly manage operations in every country.
                                </p>
                                <button className="group px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-bold uppercase tracking-widest transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(22,163,74,0.4)] flex items-center gap-3">
                                    Register Now
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>

                            {/* Steps */}
                            <div className="space-y-8">
                                {steps.map((step, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.2 }}
                                        className="flex gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                                    >
                                        <div className="shrink-0 w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center text-2xl font-display font-bold text-green-500 shadow-inner">
                                            {step.num}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2 text-white">{step.title}</h4>
                                            <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PartnersRedesign;
