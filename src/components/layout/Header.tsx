import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { navigation, type NavItem } from '../../data/navigation';

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "bg-white/95 backdrop-blur-sm shadow-md py-2" : "bg-white py-4"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <img src="/logo.png" alt="Mile High Family Dental" className="h-16 md:h-20 w-auto object-contain" />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-6">
                    {navigation.map((item) => (
                        <DesktopNavItem key={item.label} item={item} />
                    ))}
                </nav>

                {/* CTA Buttons */}
                <div className="hidden lg:flex items-center gap-4">
                    <a href="tel:3037775379" className="flex items-center gap-2 text-brand font-medium hover:text-brand-dark">
                        <Phone className="h-4 w-4" />
                        <span>(303) 777-5379</span>
                    </a>
                    <Button className="bg-brand text-white hover:bg-brand shadow-sm">Request Appointment</Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2 text-secondary hover:text-brand"
                    onClick={() => setMobileMenuOpen(true)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-50 shadow-xl overflow-y-auto"
                        >
                            <div className="p-4 flex flex-col h-full">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="font-heading font-bold text-xl text-brand">Menu</span>
                                    <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-500 hover:text-red-500">
                                        <X className="h-6 w-6" />
                                    </button>
                                </div>

                                <div className="flex-1 flex flex-col gap-2">
                                    {navigation.map((item) => (
                                        <MobileNavItem key={item.label} item={item} />
                                    ))}
                                </div>

                                <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-4">
                                    <Button className="w-full justify-center bg-brand text-white hover:bg-brand-dark shadow-sm">Request Appointment</Button>
                                    <a href="tel:3037775379" className="flex items-center justify-center gap-2 text-brand font-medium">
                                        <Phone className="h-4 w-4" />
                                        <span>(303) 777-5379</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

// Desktop Nav Item (Recursive for dropdowns)
const DesktopNavItem: React.FC<{ item: NavItem }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');

    if (item.children) {
        return (
            <div
                className="relative group"
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <Link
                    to={item.href}
                    className={cn(
                        "flex items-center gap-1 font-medium text-sm py-2 hover:text-brand transition-colors",
                        isActive ? "text-brand" : "text-secondary"
                    )}
                >
                    {item.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen ? "rotate-180" : "")} />
                </Link>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-md overflow-hidden border border-slate-100 py-2 z-50"
                        >
                            {item.children.map((child) => (
                                <Link
                                    key={child.label}
                                    to={child.href}
                                    className="block px-4 py-2 text-sm text-secondary hover:bg-slate-50 hover:text-brand"
                                >
                                    {child.label}
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    return (
        <Link
            to={item.href}
            className={cn(
                "font-medium text-sm hover:text-brand transition-colors",
                isActive ? "text-brand" : "text-secondary"
            )}
        >
            {item.label}
        </Link>
    );
};

// Mobile Nav Item
const MobileNavItem: React.FC<{ item: NavItem }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isActive = location.pathname === item.href;

    if (item.children) {
        return (
            <div className="border-b border-slate-50 last:border-0">
                <div
                    className="flex justify-between items-center py-3 pr-2"
                >
                    <Link
                        to={item.href}
                        className={cn("font-medium text-base", isActive ? "text-brand" : "text-secondary")}
                    >
                        {item.label}
                    </Link>
                    <button
                        className="p-1"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <ChevronDown className={cn("h-5 w-5 text-slate-400 transition-transform", isOpen ? "rotate-180" : "")} />
                    </button>
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden bg-slate-50 rounded-md mb-2"
                        >
                            <div className="flex flex-col p-2 gap-2">
                                {item.children.map((child) => (
                                    <Link
                                        key={child.label}
                                        to={child.href}
                                        className="block px-3 py-2 text-sm text-slate-600 hover:text-brand rounded-md"
                                    >
                                        {child.label}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    return (
        <Link
            to={item.href}
            className={cn(
                "block py-3 border-b border-slate-50 last:border-0 font-medium text-base",
                isActive ? "text-brand" : "text-secondary"
            )}
        >
            {item.label}
        </Link>
    );
};

export default Header;
