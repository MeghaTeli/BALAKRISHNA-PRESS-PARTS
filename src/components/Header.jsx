import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Factory,
    CheckCircle,
    BarChart,
    Users,
    Award,
    BookOpen,
    Mail,
    Phone,
    MapPin,
    ChevronRight,
    Wrench,
    Cog,
    Shield,
    Palette,
    HardHat,
    Droplets,
    Ruler,
    Sprout,
    Truck,
    Building,
    Plane,
    LineChart,
    Star,
    Zap,
    Hammer,
    Menu,
    X
} from 'lucide-react';

import logo from '../Images/Balkrishna-Press-Parts-Logo-e1701066991347-300x130.png';

const navItems = [
    { name: 'Home', page: 'home' },
    { name: 'About Us', page: 'about' },
    { name: 'Quality', page: 'quality' },
    { name: 'Infrastructure', page: 'infrastructure' },
    { name: 'Products', page: 'products' },
    { name: 'Gallery', page: 'gallery' },
    { name: 'Contact Us', page: 'contact' },
];

const navVariants = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Header = ({ currentPage, onPageChange }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            // Light/Clean styling with frosted glass effect
            className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-gray-100"
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between py-4">
                    {/* Branding / Logo Area */}
                    <motion.div
                        className="flex items-center gap-4"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <a href="#" onClick={() => onPageChange('home')} className="flex items-center space-x-2">
                            <motion.div
                                // Logo Box: CHANGED from bg-gray-900 to bg-white
                                className="w-16 h-16 rounded-xl flex items-center justify-center shadow-xl bg-white"
                                whileHover={{ rotate: 5 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <img
                                    src={logo}
                                    alt="Balakrishna Press Parts Logo"
                                    className="w-full h-full object-contain"
                                />
                            </motion.div>
                        </a>
                        <div>
                            <motion.h1
                                // Dark text color for light background
                                className="text-2xl font-bold text-gray-800"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                BALAKRISHNA PRESS PARTS
                            </motion.h1>
                            <motion.p
                                // Lighter dark text for tagline
                                className="text-sm text-gray-600"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                ISO 9001:2015 & IATF 16949:2016 Certified
                            </motion.p>
                        </div>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <motion.nav
                        className="hidden lg:flex space-x-1 relative items-center"
                        initial="hidden"
                        animate="show"
                        variants={{
                            show: { transition: { staggerChildren: 0.1 } }
                        }}
                    >
                        {/* Active Tab Indicator (Traveling effect using layoutId) */}
                        {/* Note: The actual size and position calculation is complex and omitted, but this element provides the smooth animation effect. */}
                        <motion.div
                            className="absolute bg-gray-200 rounded-full"
                            layout
                            layoutId="activeTab"
                            transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        />

                        {navItems.map((item, index) => (
                            <motion.div
                                key={item.name}
                                className="relative"
                                variants={navVariants}
                            >
                                <motion.a
                                    href="#"
                                    onClick={() => onPageChange(item.page)}
                                    // Styling to match image (dark text, light highlight)
                                    className={`block px-4 py-2 font-medium rounded-full transition-colors duration-300 z-10 relative ${
                                        currentPage === item.page
                                            // Active Link: dark text (on the light highlight)
                                            ? 'text-gray-900 bg-gray-200'
                                            // Inactive Link: dark text, light hover
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                    whileHover={{ y: -2 }}
                                    transition={{ type: "spring", stiffness: 500 }}
                                >
                                    {item.name}
                                </motion.a>
                            </motion.div>
                        ))}
                    </motion.nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-gray-800"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key={isMenuOpen ? "close" : "menu"}
                            transition={{ duration: 0.2 }}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </motion.div>
                    </button>
                </div>
            </div>
            {/* Mobile Navigation Dropdown */}
            <motion.nav
                className="lg:hidden absolute w-full left-0 origin-top bg-white shadow-md z-40"
                initial={false}
                animate={isMenuOpen ? "open" : "closed"}
                variants={{
                    open: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
                    closed: { height: 0, opacity: 0, transition: { duration: 0.3 } }
                }}
            >
                {isMenuOpen && (
                    <div className="py-2">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href="#"
                                onClick={() => {
                                    onPageChange(item.page);
                                    setIsMenuOpen(false);
                                }}
                                className={`block py-3 px-6 transition-colors duration-300 ${
                                    currentPage === item.page
                                        ? 'bg-gray-100 text-gray-900 font-semibold'
                                        : 'text-gray-800 hover:bg-gray-50'
                                }`}
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                )}
            </motion.nav>
        </motion.header>
    );
};

export default Header;