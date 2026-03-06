import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Smile, Sparkles, Shield, ClipboardList, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
    {
        icon: Smile,
        title: 'General Dentistry',
        description: 'Routine cleanings, fillings, and preventive care to keep your smile healthy.',
        href: '/services/general'
    },
    {
        icon: Sparkles,
        title: 'Cosmetic Dentistry',
        description: 'Whitening, veneers, and bonding to enhance the beauty of your smile.',
        href: '/services/cosmetic'
    },
    {
        icon: Activity,
        title: 'Implants & Surgery',
        description: 'Advanced solutions for tooth replacement and oral surgery needs.',
        href: '/services/implants'
    },
    {
        icon: Shield,
        title: 'Emergency Care',
        description: 'Prompt attention for dental emergencies when you need it most.',
        href: '/services/emergency'
    },
    {
        icon: ClipboardList,
        title: 'Dentures & Partials',
        description: 'Custom-fitted solutions to restore your smile and ability to chew with confidence.',
        href: '/services/dentures'
    },
    {
        icon: Clock,
        title: 'Same-Day Crowns',
        description: 'High-quality crowns in a single visit using CEREC technology.',
        href: '/services/same-day'
    }
];

const ServicesGrid: React.FC = () => {
    return (
        <section id="services-section" className="py-20 bg-slate-50 scroll-mt-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">Comprehensive Dental Services</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                        We offer a full range of dental treatments to ensure your oral health and confidence.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
                        >
                            <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center text-brand mb-6 group-hover:bg-brand group-hover:text-white transition-colors">
                                <service.icon className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
                            <p className="text-slate-500 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <Link to={service.href} className="text-brand font-medium hover:underline inline-flex items-center">
                                Learn more
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesGrid;
