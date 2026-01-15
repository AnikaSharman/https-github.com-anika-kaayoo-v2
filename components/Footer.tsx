import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone, ArrowRight, Globe, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assets } from '../src/constants';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="w-full bg-slate-950 relative overflow-hidden pt-24 pb-12 font-sans selection:bg-green-500/30">

            {/* 1. Ambient 'Northern Lights' Background - Living Gradient Mesh */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-green-900/10 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '10s' }}></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-blue-900/10 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '15s', animationDelay: '2s' }}></div>
            </div>

            <div className="container mx-auto px-6 md:px-8 relative z-10">

                {/* 2. Top Tier: Kinetic Headline & System Status */}
                <div className="flex flex-col lg:flex-row justify-between items-end mb-20 border-b border-white/5 pb-10 gap-10">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-green-500/80 text-xs font-mono uppercase tracking-widest">System Operational</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-display font-medium text-white tracking-tight leading-[0.9]">
                            Powering <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Global Motion.</span>
                        </h2>
                    </div>

                    {/* Newsletter Module (Bento Style) */}
                    <div className="w-full lg:w-auto bg-white/5 border border-white/5 backdrop-blur-sm rounded-3xl p-2 pl-4 flex items-center gap-2 group focus-within:bg-white/10 transition-all duration-500 cursor-text">
                        <Mail className="text-slate-500 group-focus-within:text-green-400 transition-colors" size={20} />
                        <input
                            type="email"
                            placeholder="Stay synchronized"
                            className="bg-transparent border-none text-white placeholder:text-slate-500 focus:ring-0 w-full md:w-64 outline-none h-12"
                        />
                        <button className="h-12 px-6 rounded-2xl bg-white text-slate-950 font-bold hover:bg-green-400 transition-colors flex items-center gap-2 group/btn">
                            Join
                            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* 3. The Kinetic Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 mb-32">

                    {/* Brand Module (Span 4) */}
                    <div className="md:col-span-2 lg:col-span-4 bg-white/[0.02] border border-white/5 rounded-[2rem] p-10 hover:bg-white/[0.04] transition-colors duration-500 flex flex-col justify-between h-full min-h-[300px]">
                        <div>
                            {/* STRICT LOGO RULE: Invert + Hue Rotate for White Text / Green Icon */}
                            <img src={assets.logo} alt="Kaayoo" className="h-10 w-auto invert hue-rotate-180 brightness-125 saturate-150 opacity-100 mb-8" />
                            <p className="text-slate-400 text-lg font-light leading-relaxed max-w-sm">
                                Architecting the backbone of the electric future. Precision-engineered charging infrastructure for a cleaner planet.
                            </p>
                        </div>
                        <div className="flex gap-4 pt-8">
                            {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 transition-all duration-300 hover:scale-110">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Cluster (Span 3) */}
                    <div className="md:col-span-2 lg:col-span-3 bg-white/[0.02] border border-white/5 rounded-[2rem] p-10 hover:bg-white/[0.04] transition-colors duration-500">
                        <h4 className="text-white/40 font-mono text-xs uppercase tracking-widest mb-8">Navigation</h4>
                        <ul className="space-y-4">
                            {['Solutions', 'Technology', 'Partners', 'About Us', 'Careers'].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item.toLowerCase().replace(' ', '')}`} className="group flex items-center gap-3 text-slate-300 hover:text-white transition-colors text-lg font-light">
                                        <div className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-green-500 group-hover:w-2 transition-all duration-300"></div>
                                        <span className="group-hover:translate-x-2 transition-transform duration-300">{item}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact / Map Module (Span 5) */}
                    <div className="md:col-span-4 lg:col-span-5 bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/5 rounded-[2rem] p-10 relative overflow-hidden group">

                        {/* Decorative Map Pattern (CSS Grid) */}
                        <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-700"
                            style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
                        </div>

                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <h4 className="text-white/40 font-mono text-xs uppercase tracking-widest mb-8">Global HQ</h4>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white/10 p-3 rounded-xl text-green-400">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h5 className="text-white font-medium text-xl">Berlin, Germany</h5>
                                            <p className="text-slate-400 font-light">Leipziger Platz 15, 10117</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 group/mail cursor-pointer">
                                        <div className="bg-white/10 p-3 rounded-xl text-blue-400 group-hover/mail:text-white transition-colors">
                                            <Mail size={24} />
                                        </div>
                                        <span className="text-slate-300 group-hover/mail:text-white transition-colors text-lg">info@kaayoo.com</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 flex gap-4">
                                <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl py-4 text-white text-sm font-medium transition-all flex items-center justify-center gap-2 group/btn">
                                    Contact Support
                                    <ArrowUpRight size={16} className="text-slate-500 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                                </button>
                                <button className="flex-1 bg-green-500 hover:bg-green-400 text-slate-950 rounded-xl py-4 text-sm font-bold transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                                    Book Demo
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. Bottom Utility & Massive Watermark */}
                <div className="relative border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-mono text-slate-600 uppercase tracking-widest">
                    <p>© 2025 Kaayoo Energy GmbH</p>
                    <div className="flex gap-8">
                        <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/" className="hover:text-white transition-colors">Imprint</Link>
                        <Link to="/" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>

            {/* MASSIVE AMBIENT WATERMARK */}
            <div className="absolute bottom-[-4vw] left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none overflow-hidden">
                <h1 className="text-[25vw] font-display font-bold text-white/[0.02] leading-none tracking-tighter" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.02)' }}>
                    KAAYOO
                </h1>
            </div>

        </footer>
    );
};

export default Footer;