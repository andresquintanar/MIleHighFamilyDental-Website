import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
    '/images/hero/hero-9.jpg',
];

const Hero: React.FC = () => {
    const [showSlideshow, setShowSlideshow] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const scrollToServices = () => {
        const servicesSection = document.getElementById('services-section');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        // Wait 10 seconds before starting the slideshow
        const timer = setTimeout(() => {
            setShowSlideshow(true);
        }, 10000);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (showSlideshow) {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % images.length);
            }, 5000); // Change image every 5 seconds
            return () => clearInterval(interval);
        }
    }, [showSlideshow]);

    return (
        <section className="relative min-h-[600px] lg:min-h-[800px] pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden flex items-center">
            {/* Base Light Blue Background Layer */}
            <div className="absolute inset-0 bg-brand z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-light via-brand to-brand-dark opacity-90"></div>
                {/* Subtle soft glows for depth */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(255,255,255,0.3)_0%,_transparent_60%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_rgba(255,255,255,0.1)_0%,_transparent_60%)]"></div>
            </div>

            {/* Slideshow Layer */}
            <AnimatePresence mode="wait">
                {showSlideshow && (
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 z-10"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] scale-110 group-hover:scale-100"
                            style={{ backgroundImage: `url(${images[currentIndex]})` }}
                        />
                        {/* Overlay for contrast - using a softer blue tint */}
                        <div className="absolute inset-0 bg-brand-dark/40 mix-blend-multiply"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent"></div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Initial Blue Patterns (fades out when slideshow starts) */}
            <AnimatePresence>
                {!showSlideshow && (
                    <motion.div
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 z-10 overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white rounded-full mix-blend-overlay filter blur-[100px] -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
                        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white rounded-full mix-blend-overlay filter blur-[100px] translate-x-1/2 translate-y-1/2 opacity-10"></div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-4 relative z-20 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <img
                        src="/logo.png"
                        alt="Mile High Family Dental"
                        className="h-28 md:h-40 lg:h-56 w-auto mx-auto mb-10 drop-shadow-sm"
                    />
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                        Elevating your Smile
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-50 mb-10 max-w-2xl mx-auto font-light">
                        Trustworthy, clean, and modern dentistry in Denver using the latest technology.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-brand text-white hover:bg-brand-dark text-lg">
                            Request Appointment
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-white border-white hover:bg-white/10 text-lg"
                            onClick={scrollToServices}
                        >
                            Our Services
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
