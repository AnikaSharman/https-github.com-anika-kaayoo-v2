import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Globe, Heart, Sparkles } from 'lucide-react';
import { assets } from '../constants';
import PremiumCard from '../../components/PremiumCard';
import BackButton from '../../components/BackButton';

const CareersPage = () => {
    return (
        <div className="bg-white min-h-screen relative">
            <BackButton className="!top-28" /> {/* Adjust position for this specific layout if needed */}
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl mx-auto"
                    >
                        <span className="inline-block px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
                            Join the team
                        </span>
                        <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-8 leading-tight">
                            Scale Your <span className="text-green-600 underline decoration-green-200 underline-offset-8">Career</span> with Us
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                            Join Kaayoo and help us build the infrastructure for a greener, smarter tomorrow.
                        </p>
                        <a href="mailto:careers@kaayoo.com" className="inline-block bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-green-600 transition-all shadow-xl">
                            Explore Opportunities
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Why Join Us */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Why Kaayoo?</h2>
                        <p className="text-slate-600 text-lg">We prioritize continuous development and worldwide impact.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <Globe className="w-6 h-6 text-green-600" />,
                                title: "Worldwide Impact",
                                desc: "Work on projects that empower green initiatives across different countries and continents."
                            },
                            {
                                icon: <Sparkles className="w-6 h-6 text-green-600" />,
                                title: "Pacing & Growth",
                                desc: "Thrive in an environment of continuous technical and professional development."
                            },
                            {
                                icon: <Heart className="w-6 h-6 text-green-600" />,
                                title: "Purpose Driven",
                                desc: "Every line of code and every hardware installation contributes to a carbon-neutral planet."
                            },
                            {
                                icon: <Briefcase className="w-6 h-6 text-green-600" />,
                                title: "Innovation Hub",
                                desc: "Collaborate with industry experts in European engineering and cloud infrastructure."
                            }
                        ].map((item, i) => (
                            <div key={i} className="h-full">
                                <PremiumCard className="h-full p-8 px-6">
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

            {/* Application Section */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="bg-black rounded-[3.5rem] p-12 md:p-20 text-center overflow-hidden relative">
                        {/* Background Visual */}
                        <div className="absolute inset-0 opacity-20 pointer-events-none">
                            <img src={assets.partner.abstract2} alt="" className="w-full h-full object-cover" />
                        </div>

                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Didn't find what you were looking for?</h2>
                            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                                We are always looking for talented engineers, designers, and e-mobility enthusiasts. Send us your resume and we'll keep you in mind for future openings.
                            </p>
                            <a href="mailto:careers@kaayoo.com" className="inline-block bg-white text-black px-12 py-4 rounded-full font-extrabold hover:bg-green-500 hover:text-white transition-all">
                                Join our talent pool
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareersPage;
