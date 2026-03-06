import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-secondary py-8 text-center text-sm text-slate-400">
            <div className="container mx-auto px-4">
                © {new Date().getFullYear()} Mile High Family Dental. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
