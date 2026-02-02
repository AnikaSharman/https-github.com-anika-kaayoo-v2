import React from 'react';
import Contact from '../../components/Contact';

import BackButton from '../../components/BackButton';

const ContactPage = () => {
    return (
        <div className="pt-24" style={{ zoom: '78%' }}>
            <BackButton />
            <Contact />
        </div>
    );
};

export default ContactPage;
