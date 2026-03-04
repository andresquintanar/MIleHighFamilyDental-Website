import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-secondary p-8 text-white">
            <div className="container mx-auto grid gap-8 md:grid-cols-3">
                <div>
                    <h3 className="mb-4 text-xl font-bold font-heading">Mile High Family Dental</h3>
                    <p className="text-slate-300">Providing quality dental care for the whole family.</p>
                </div>
                <div>
                    <h4 className="mb-4 font-bold">Contact</h4>
                    <p className="text-slate-300">123 Dental Way<br />Denver, CO 80202</p>
                    <p className="text-slate-300 mt-2">Phone: (303) 555-0123</p>
                </div>
                <div>
                    <h4 className="mb-4 font-bold">Hours</h4>
                    <p className="text-slate-300">Mon - Fri: 8am - 5pm</p>
                    <p className="text-slate-300">Sat - Sun: Closed</p>
                </div>
            </div>
            <div className="mt-8 border-t border-slate-700 pt-4 text-center text-sm text-slate-400">
                © {new Date().getFullYear()} Mile High Family Dental. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
