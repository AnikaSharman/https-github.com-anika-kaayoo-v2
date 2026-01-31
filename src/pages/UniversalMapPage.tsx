import React from 'react';
import { Link } from 'react-router-dom';

const UniversalMapPage = () => {
    return (
        <div style={{ padding: '100px', textAlign: 'center' }}>
            <h1>Universal Map Page - Debug Mode</h1>
            <p>If you see this, the routing works.</p>
            <Link to="/" style={{ color: 'blue', textDecoration: 'underline' }}>Go Home</Link>
        </div>
    );
};

export default UniversalMapPage;
