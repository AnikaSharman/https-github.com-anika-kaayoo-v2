import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
    to?: string;
    className?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ to = '/', className = '' }) => {
    return (
        <Link
            to={to}
            className={`absolute top-24 left-6 z-50 p-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full shadow-lg hover:bg-white hover:scale-105 transition-all duration-300 group ${className}`}
            title="Go Back"
        >
            <ArrowLeft className="w-6 h-6 text-slate-600 group-hover:text-slate-900 transition-colors" />
        </Link>
    );
};

export default BackButton;
