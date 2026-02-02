import React from 'react';
import About from '../../components/About';

import BackButton from '../../components/BackButton';

const AboutPage = () => {
    return (
        <div className="pt-20"> {/* Add padding for fixed navbar */}
            <BackButton />
            <About />
        </div>
    );
};

export default AboutPage;
