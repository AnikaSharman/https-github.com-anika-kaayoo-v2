import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Monitor, Smartphone, Globe, CloudLightning, Tag, ArrowRight, Layers, ShoppingBag, Map as MapIcon, Database, X, CheckCircle, ChevronRight } from 'lucide-react';
import { assets } from '../src/constants';

const solutions = [
    {
        id: 1,
        title: "Smart SCMS (SaaS)",
        subtitle: "Management System",
        description: "Our user-friendly platform is designed to streamline and optimize the operation, management, and utilization of EV charging stations. It serves as the backbone for managing the ecosystem of EV charging infrastructure.",
        details: [
            "Real-time monitoring and control of charging points",
            "Automated billing, invoicing, and tariff management",
            "Comprehensive reporting and analytics dashboard",
            "User management and access control systems",
            "Remote diagnostics and firmware updates"
        ],
        icon: <CloudLightning className="w-8 h-8" />,
        color: "bg-green-600",
        textColor: "text-green-600",
        image: assets.images.scms,
        colSpan: "md:col-span-2",
        highlight: "Enterprise Grade",
        cta: "Request Demo"
    },
    {
        id: 2,
        title: "Roaming Hub (OCPI)",
        subtitle: "Global Networking",
        description: "Streamline the process between CPOs and EMSPs to enhance operations, boost user experience, improve accessibility to charging infrastructure, and integrate with broader energy systems.",
        details: [
            "Seamless OCPI protocol integration",
            "Expanded network reach for EV drivers",
            "Automated roaming settlement and clearing",
            "Real-time data exchange with partners"
        ],
        icon: <Globe className="w-8 h-8" />,
        color: "bg-emerald-600",
        textColor: "text-emerald-600",
        image: assets.images.roaming,
        colSpan: "md:col-span-1",
        highlight: "Global Reach",
        cta: "Connect Now"
    },
    {
        id: 3,
        title: "Universal Map (WAM)",
        modalTitle: "Reserve your Charging Spots on our Global Map",
        subtitle: "Universal WAM",
        description: "Our EV map is a digital tool that provides information about EV charging stations' locations, availability, and other relevant details to EV owners and drivers. Ensuring your registration on it benefits EV drivers in planning their trips, finding nearby charging options, and ensuring a smooth and anxiety-free driving experience.",
        featuresIntro: "Here are some key features and benefits of Kaayoo EV map:",
        details: [
            "Real-time Availability",
            "Navigation and Directions",
            "Trip Planning",
            "Comprehensive Charging Station Data"
        ],
        icon: <MapIcon className="w-8 h-8" />,
        color: "bg-emerald-500",
        textColor: "text-emerald-600",
        image: assets.images.map,
        colSpan: "md:col-span-1",
        highlight: "User Facing",
        cta: "View Map",
        link: "/solutions/universal-map"
    },
    {
        id: 4,
        title: "Smart-Devices Apps",
        subtitle: "Mobile Experience",
        description: "Smartphone applications providing EV owners with the ability to locate stations, manage charging sessions, and access related services for enhanced convenience.",
        details: [
            "White-label iOS and Android apps",
            "QR code scanning and payment integration",
            "Charging session history and receipts",
            "Push notifications for charge status"
        ],
        icon: <Smartphone className="w-8 h-8" />,
        color: "bg-cyan-500",
        textColor: "text-cyan-600",
        image: assets.images.app,
        colSpan: "md:col-span-1",
        highlight: "Top Rated",
        cta: "Explore App"
    },
    {
        id: 5,
        title: "White Labelling Stack",
        subtitle: "Your Brand",
        description: "A fully customizable EV charging solutions stack for cloud infrastructure, SCMS portal, mobile apps, and others, placing your brand at the forefront.",
        details: [
            "Custom branding for web and mobile interfaces",
            "Tailored domain and email configurations",
            "Brand-aligned UI/UX design components",
            "Keep your customer relationships direct"
        ],
        icon: <Tag className="w-8 h-8" />,
        color: "bg-slate-700",
        textColor: "text-slate-700",
        image: assets.images.whitelabel,
        colSpan: "md:col-span-1",
        highlight: "Brand First",
        cta: "Start Branding"
    },
    {
        id: 6,
        title: "Hardware Store",
        subtitle: "Chargers & Components",
        description: "A broad range of chargers and components for all uses including commercial and personal chargers, connectors, and cables with high-level specifications.",
        details: [
            "AC Chargers (7kW - 22kW) for home/office",
            "DC Fast Chargers (30kW - 360kW) for highways",
            "High-quality cables and connectors",
            "Smart energy management components"
        ],
        icon: <ShoppingBag className="w-8 h-8" />,
        color: "bg-orange-500",
        textColor: "text-orange-600",
        image: assets.images.hardware,
        colSpan: "md:col-span-3 lg:col-span-3",
        highlight: "Premium Hardware",
        cta: "Visit Store"
    }
];

const revenueSources = [
    {
        id: "saas",
        title: "Smart Management (SaaS)",
        desc: "Deploy a fully white-labeled charging management platform for your clients. Monetize through monthly subscription tiers for operators, fleet managers, and residential users.",
        features: ["Multi-Tenant Architecture", "Real-time Monitoring Dashboard", "Automated Billing & Invoicing", "Driver Mobile Apps"],
        image: assets.images.smartManagement
    },
    {
        id: "hardware",
        title: "Hardware Reselling",
        desc: "Direct revenue from selling premium EV charging stations. Earn margins on every unit sold to commercial or residential clients, backed by our robust supply chain.",
        features: ["High-Performance AC/DC Chargers", "Custom Branding Options", "5-Year Warranty Support", "Global Shipping Logistics"],
        image: assets.images.hardwareV2
    },
    {
        id: "cpo",
        title: "Charge Point Operator",
        desc: "Own and operate charging stations to earn recurring revenue from energy sales. Set your own tariffs and manage public or private charging networks.",
        features: ["Flexible Tariff Management", "Dynamic Load Balancing", "Roaming Network Integration", "Automated Payment Processing"],
        image: assets.images.cpoV2
    },
    {
        id: "transactions",
        title: "Transaction Commissions",
        desc: "Earn a percentage on every charging session processed through your network. Scale your revenue effortlessly as utilization rates increase across your stations.",
        features: ["Real-time Revenue Tracking", "Automated Split-Payments", "Multi-Currency Support", "Transparent Reporting"],
        image: assets.images.transactionsV2
    },
    {
        id: "parking",
        title: "Parking Services",
        desc: "Integrate EV charging with parking management for dual revenue streams. Monetize parking duration alongside energy consumption for maximum yield.",
        features: ["Smart Parking Sensors", "Reserve-to-Charge System", "Overstay Fee Automation", "License Plate Recognition"],
        image: assets.images.parkingV2
    },
    {
        id: "services",
        title: "Professional Services",
        desc: "Offer installation, maintenance, and support packages. Build long-term client relationships through recurring service contracts and SLA-backed support.",
        features: ["Site Assessment & Planning", "Certified Installation Partners", "24/7 Technical Support", "Preventative Maintenance"],
        image: assets.images.services
    }
];

const stats = [
    { val: "$900B+", label: "EV Market by 2030" },
    { val: "300M+", label: "EVs on Road by 2030" },
    { val: "27%", label: "Annual Market Growth" },
    { val: "200M+", label: "Chargers Needed 2030" },
];

const TiltCard = ({ children, className = "", onClick }: { children?: React.ReactNode, className?: string, onClick?: () => void }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);
    const sheenX = useTransform(mouseX, [-0.5, 0.5], ["-100%", "200%"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative h-full w-full rounded-3xl transition-all duration-200 ease-out hover:shadow-2xl hover:shadow-green-900/20 cursor-pointer ${className}`}
        >
            <div className="absolute inset-0 rounded-3xl overflow-hidden bg-slate-900 transform-style-3d border border-white/10 group">
                {/* 3D Sheen Effect */}
                <motion.div
                    style={{ left: sheenX }}
                    className="absolute top-0 bottom-0 w-[50%] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 z-20 blur-sm"
                />

                {children}
            </div>
        </motion.div>
    );
};

const SolutionModal = ({ solution, onClose }: { solution: typeof solutions[0] & { modalTitle?: string, featuresIntro?: string, link?: string }, onClose: () => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

            {/* Modal Card */}
            <motion.div
                layoutId={`card-${solution.id}`}
                className="relative w-full max-w-4xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 w-10 h-10 bg-black/10 hover:bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center transition-colors"
                >
                    <X size={20} className="text-slate-900" />
                </button>

                {/* Left: Image & Visuals */}
                <div className="md:w-5/12 relative min-h-[300px] md:min-h-full">
                    <img
                        src={solution.image}
                        alt={solution.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                {/* Right: Content */}
                <div className="md:w-7/12 p-8 md:p-12 overflow-y-auto bg-white">
                    <span className={`text-xs font-bold uppercase tracking-widest ${solution.textColor} mb-2 block`}>
                        {solution.subtitle}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                        {solution.modalTitle || solution.title}
                    </h2>

                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                        {solution.description}
                    </p>

                    <div className="space-y-4 mb-10">
                        {solution.featuresIntro ? (
                            <p className="text-slate-700 font-medium">{solution.featuresIntro}</p>
                        ) : (
                            <h4 className="text-sm font-bold uppercase tracking-wide text-slate-400">Key Features</h4>
                        )}
                        <ul className="grid grid-cols-1 gap-3">
                            {solution.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-slate-700">
                                    <CheckCircle size={18} className="text-green-500 mt-1 shrink-0" />
                                    <span className="font-medium">{detail}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="pt-8 border-t border-slate-100 flex gap-4">
                        <Link to={solution.link || "/contact"} className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 group">
                            {solution.cta}
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button onClick={onClose} className="px-8 py-4 rounded-xl font-bold border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                            Close
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const RevenueDisplay = () => {
    const [activeId, setActiveId] = useState(revenueSources[0].id);

    return (
        <div className="w-full max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                {/* Left Column: Interactive Accordion List */}
                <div className="space-y-6">
                    {revenueSources.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            onMouseEnter={() => setActiveId(item.id)}
                            className={`group cursor-pointer py-6 px-9 rounded-3xl transition-all duration-300 border ${activeId === item.id
                                ? 'bg-white border-green-500/30 shadow-xl shadow-green-900/5'
                                : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                                }`}
                        >
                            <div className="flex items-center gap-4 mb-3">
                                <span className={`text-sm font-bold tracking-widest uppercase transition-colors duration-300 ${activeId === item.id ? 'text-green-600' : 'text-slate-400 group-hover:text-slate-600'
                                    }`}>
                                    0{idx + 1}
                                </span>
                                <h3 className={`text-2xl font-bold transition-colors duration-300 ${activeId === item.id ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-700'
                                    }`}>
                                    {item.title}
                                </h3>
                            </div>

                            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeId === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                }`}>
                                <p className="text-slate-600 text-lg leading-relaxed mb-6 font-normal pl-12 pr-2 text-justify">
                                    {item.desc}
                                </p>
                                <ul className="space-y-3 pl-12">
                                    {item.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700 uppercase tracking-wide">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Right Column: Sticky Visual Preview */}
                <div className="relative lg:h-[800px] lg:sticky lg:top-32 hidden lg:block rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
                    <AnimatePresence mode="wait">
                        {revenueSources.map((item) => (
                            item.id === activeId && (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                    className="absolute inset-0 w-full h-full"
                                >
                                    <div className="absolute inset-0 bg-slate-900/5 z-10 mix-blend-multiply transition-opacity duration-500" />
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Overlay Gradient for Text Contrast (Optional, kept minimal) */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent z-20" />
                                </motion.div>
                            )
                        ))}
                    </AnimatePresence>
                </div>

            </div>
        </div>
    );
};

const Solutions = () => {
    const [selectedSolution, setSelectedSolution] = useState<typeof solutions[0] | null>(null);

    return (
        <section className="w-full flex justify-center bg-white pt-[164px] pb-0">
            <div className="w-full bg-slate-50/50 p-0 overflow-hidden relative">

                {/* Modal Container */}
                <AnimatePresence>
                    {selectedSolution && (
                        <SolutionModal
                            solution={selectedSolution}
                            onClose={() => setSelectedSolution(null)}
                        />
                    )}
                </AnimatePresence>

                {/* Header & Grid */}
                <div className="max-w-7xl mx-auto px-6">
                    {/* Header */}
                    <div className="mb-16 text-center max-w-5xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight uppercase tracking-tight"
                        >
                            Our <span className="text-green-600">Solutions</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-slate-600 text-lg md:text-xl font-normal leading-relaxed max-w-4xl mx-auto"
                        >
                            A complete suite of tools designed to power your EV business from the ground up, tailored for CPOs, EMSPs, and Strategic Partners.
                        </motion.p>
                    </div>

                    {/* Dynamic Bento Grid - 4 Columns Pattern for Perfect Alignment + Interest */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24 auto-rows-[280px]">

                        {/* Item 1: SCMS (The Hero Feature) - 2x2 Square */}
                        <div className="lg:col-span-2 lg:row-span-2 relative group rounded-[2.5rem] overflow-hidden">
                            <TiltCard onClick={() => setSelectedSolution(solutions[0])}>
                                <img src={solutions[0].image} alt={solutions[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />

                                {/* Floating Glass Card */}
                                <div className="absolute bottom-8 left-8 right-8 p-8 bg-slate-950/40 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-300 group-hover:bg-slate-950/50">
                                    <div className="absolute top-0 right-0 p-6 opacity-30"><CloudLightning className="w-16 h-16 text-white" /></div>
                                    <span className="text-green-400 font-bold uppercase tracking-widest text-xs mb-3 block">{solutions[0].subtitle}</span>
                                    <h3 className="text-3xl md:text-5xl text-white font-display uppercase font-bold mb-4">{solutions[0].title}</h3>
                                    <p className="text-slate-200 text-sm md:text-lg line-clamp-3 leading-relaxed font-light opacity-90">{solutions[0].description}</p>
                                </div>
                            </TiltCard>
                        </div>

                        {/* Item 2: Roaming - 1x1 */}
                        <div className="lg:col-span-1 lg:row-span-1 relative group rounded-[2.5rem] overflow-hidden">
                            <TiltCard onClick={() => setSelectedSolution(solutions[1])}>
                                <img src={solutions[1].image} alt={solutions[1].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-emerald-950/50 backdrop-blur-xl border border-emerald-500/20 p-6 rounded-[1.5rem] shadow-lg">
                                        <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px] block mb-2">{solutions[1].subtitle}</span>
                                        <h3 className="text-lg text-white font-display uppercase font-bold leading-tight">{solutions[1].title}</h3>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>

                        {/* Item 3: Map - 1x1 */}
                        <div className="lg:col-span-1 lg:row-span-1 relative group rounded-[2.5rem] overflow-hidden">
                            <TiltCard onClick={() => setSelectedSolution(solutions[2])}>
                                <img src={solutions[2].image} alt={solutions[2].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-slate-950/50 backdrop-blur-xl border border-white/10 p-6 rounded-[1.5rem] shadow-lg">
                                        <span className="text-green-400 font-bold uppercase tracking-wider text-[10px] block mb-2">{solutions[2].subtitle}</span>
                                        <h3 className="text-lg text-white font-display uppercase font-bold leading-tight">{solutions[2].title}</h3>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>

                        {/* Item 4: App - 1x1 */}
                        <div className="lg:col-span-1 lg:row-span-1 relative group rounded-[2.5rem] overflow-hidden">
                            <TiltCard onClick={() => setSelectedSolution(solutions[3])}>
                                <img src={solutions[3].image} alt={solutions[3].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-cyan-950/50 backdrop-blur-xl border border-cyan-500/20 p-6 rounded-[1.5rem] shadow-lg">
                                        <span className="text-cyan-400 font-bold uppercase tracking-wider text-[10px] block mb-2">{solutions[3].subtitle}</span>
                                        <h3 className="text-lg text-white font-display uppercase font-bold leading-tight">{solutions[3].title}</h3>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>

                        {/* Item 5: White Label - 1x1 */}
                        <div className="lg:col-span-1 lg:row-span-1 relative group rounded-[2.5rem] overflow-hidden">
                            <TiltCard onClick={() => setSelectedSolution(solutions[4])}>
                                {/* Adjusted Image Position for Visibility */}
                                <img src={solutions[4].image} alt={solutions[4].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 object-center" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-slate-950/50 backdrop-blur-xl border border-slate-500/30 p-6 rounded-[1.5rem] shadow-lg">
                                        <span className="text-slate-300 font-bold uppercase tracking-wider text-[10px] block mb-2">{solutions[4].subtitle}</span>
                                        <h3 className="text-lg text-white font-display uppercase font-bold leading-tight">{solutions[4].title}</h3>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>

                        {/* Item 6: Hardware - 2 cols wide - REFACTORED TO BOTTOM BOX */}
                        <div className="lg:col-span-2 lg:col-start-2 lg:row-span-1 relative group rounded-[2.5rem] overflow-hidden">
                            <TiltCard onClick={() => setSelectedSolution(solutions[5])}>
                                <img src={solutions[5].image} alt={solutions[5].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-orange-950/60 via-transparent to-transparent opacity-80" />

                                <div className="absolute bottom-8 left-8 right-8 md:w-fit">
                                    <div className="bg-orange-950/50 backdrop-blur-xl border border-orange-500/20 p-8 rounded-[2rem] shadow-2xl">
                                        <span className="text-orange-400 font-bold uppercase tracking-widest text-xs mb-2 block">{solutions[5].subtitle}</span>
                                        <h3 className="text-3xl text-white font-display uppercase font-bold leading-none">{solutions[5].title}</h3>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>
                    </div>
                </div>

                {/* Revenue Sources Section */}
                <div className="mt-[164px] mb-24">
                    <div className="text-center mb-16 max-w-5xl mx-auto">
                        <h3 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-8 uppercase tracking-tight leading-tight">Revenue Sources</h3>
                        <p className="text-slate-600 text-lg md:text-xl font-normal leading-relaxed max-w-4xl mx-auto">Explore various types of revenue sources available through partnering with us.</p>
                    </div>

                    <RevenueDisplay />
                </div>

                {/* Stats Banner */}
                <div className="mt-[164px] bg-slate-900 rounded-[3rem] p-12 md:p-24 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

                    <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-16 text-center">
                        {stats.map((stat, idx) => (
                            <div key={idx}>
                                <div className="text-6xl md:text-7xl font-bold font-display mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">{stat.val}</div>
                                <div className="text-slate-400 text-sm uppercase tracking-widest font-bold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Solutions;
