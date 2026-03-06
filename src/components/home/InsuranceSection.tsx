import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, CreditCard } from 'lucide-react';

const InsuranceSection: React.FC = () => {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <div className="inline-flex items-center gap-2 bg-brand/10 text-brand px-4 py-2 rounded-full font-medium mb-6">
                            <ShieldCheck className="h-5 w-5" />
                            <span>Insurance & Financing</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary mb-6 leading-tight">
                            Quality Dental Care That's <span className="text-brand">Accessible to Everyone</span>
                        </h2>
                        <p className="text-lg text-secondary-light mb-8 leading-relaxed">
                            We believe that high-quality dentistry should be affordable. That's why we work with a wide range of insurance providers and government programs to ensure your family's smiles are protected.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-brand-light/5 p-6 rounded-2xl border border-brand-light/10">
                                <div className="h-12 w-12 bg-brand/10 text-brand rounded-2xl flex items-center justify-center mb-4">
                                    <CheckCircle2 className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-heading font-bold text-secondary mb-2">Medicaid Accepted</h3>
                                <p className="text-secondary-light text-sm">
                                    We are proud to accept Medicaid and Health First Colorado, making essential dental care available for our entire community.
                                </p>
                            </div>
                            <div className="bg-brand-light/5 p-6 rounded-2xl border border-brand-light/10">
                                <div className="h-12 w-12 bg-brand/10 text-brand rounded-2xl flex items-center justify-center mb-4">
                                    <CreditCard className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-heading font-bold text-secondary mb-2">Major Insurances</h3>
                                <p className="text-secondary-light text-sm">
                                    We work with most major PPO insurance providers. Our team will help you maximize your benefits and minimize out-of-pocket costs.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="bg-brand rounded-3xl p-1 text-white shadow-2xl relative z-10 overflow-hidden group">
                            <div className="bg-slate-900 rounded-[1.4rem] p-8 md:p-12">
                                <h3 className="text-2xl font-heading font-bold mb-8 text-center">We Accept Most PPO Plans</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {['Delta Dental', 'Cigna', 'Aetna', 'MetLife', 'United Healthcare', 'Guardian', 'Humana', 'Anthem', 'Blue Cross'].map((name) => (
                                        <div key={name} className="flex items-center justify-center p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand/40 transition-all duration-300">
                                            <span className="text-sm font-medium text-white text-center leading-tight">{name}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-12 pt-8 border-t border-white/10 text-center">
                                    <p className="text-sm text-slate-400 mb-4 italic">Don't see your provider? Give us a call!</p>
                                    <p className="text-xl font-bold text-brand-light tracking-wide font-heading">
                                        AND MANY MORE
                                    </p>
                                </div>
                            </div>

                            {/* Decorative element */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/20 rounded-full blur-3xl group-hover:bg-brand/40 transition-colors duration-500"></div>
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-light/10 rounded-full blur-3xl"></div>
                        </div>

                        {/* Background blobs for floating effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand/5 blur-[100px] -z-10 rounded-full"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default InsuranceSection;
