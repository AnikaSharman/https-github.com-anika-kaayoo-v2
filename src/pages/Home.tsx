import React from 'react';
import Hero from '../../components/Hero';

import About from '../../components/About';
import FAQ from '../../components/FAQ';
import Solutions from '../../components/Solutions';
import Partners from '../../components/Partners';

const Home = () => {
    return (
        <div className="flex flex-col bg-white">
            {/* 1. FULL SCREEN CINEMATIC HERO - ORIGINAL SCALE (Preserved as requested) */}
            <Hero />

            {/* 2. Scaled Content for the rest of the page */}
            <div style={{ zoom: '78%' }}>
                <div id="about">
                    <About />
                </div>

                <div id="solutions">
                    <Solutions />
                </div>

                <div id="partners">
                    <Partners />
                </div>

                <div id="faq" className="bg-slate-50/30">
                    <FAQ />
                </div>
            </div>
        </div >
    );
};

export default Home;
