import React from 'react';
import Hero from '../../components/Hero';

import About from '../../components/About';
import FAQ from '../../components/FAQ';
import Solutions from '../../components/Solutions';
import Partners from '../../components/Partners';

const Home = () => {
    return (
        <div className="flex flex-col bg-white">
            {/* 1. FULL SCREEN CINEMATIC HERO */}
            <Hero />

            {/* 2. CORE PHILOSOPHY / ABOUT */}
            <div id="about">
                <About />
            </div>

            {/* Targeted 78% Scaling for other sections */}
            <div style={{ zoom: '78%' }}>
                {/* 4. SOLUTIONS GRID */}
                <div id="solutions">
                    <Solutions />
                </div>

                {/* 5. PARTNERS MARQUEE */}
                <div id="partners">
                    <Partners />
                </div>

                {/* 6. FAQ SECTION */}
                <div id="faq" className="bg-slate-50/30">
                    <FAQ />
                </div>
            </div>
        </div >
    );
};

export default Home;
