import React from 'react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <section className="relative bg-gradient-to-br from-brand-dark to-brand pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <img
                        src="/logo.png"
                        alt="Mile High Family Dental"
                        className="h-24 md:h-32 w-auto mx-auto mb-8 bg-white/20 backdrop-blur-sm p-4 rounded-lg shadow-lg"
                    />
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                        Advanced Dental Care for Your Family
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-50 mb-10 max-w-2xl mx-auto font-light">
                        Trustworthy, clean, and modern dentistry in Denver using the latest technology.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-white text-brand hover:bg-slate-100 text-lg">
                            Request Appointment
                        </Button>
                        <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 text-lg">
                            Our Services
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
