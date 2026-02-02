import React from 'react';
import Solutions from '../../components/Solutions';

import BackButton from '../../components/BackButton';

const SolutionsPage = () => {
    return (
        <div className="pt-24" style={{ zoom: '78%' }}>
            <BackButton />
            <Solutions />
        </div>
    );
};

export default SolutionsPage;
