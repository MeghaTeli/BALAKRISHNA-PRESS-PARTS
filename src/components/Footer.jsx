import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

const Footer = ({ onPageChange }) => (
    <motion.footer
        // 1. Footer Container Styling: bg-gray-900, text-gray-400
        className="bg-gray-900 text-gray-400 py-12 px-6 lg:px-24 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
    >
        {/* Background Pattern: Subtle, low-opacity repeating SVG pattern */}
        <div
            className="absolute inset-0 z-0"
            // Using a CSS technique to simulate the geometric plus-like pattern
            style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
                opacity: 1 // Opacity handled by the color in the style attribute
            }}
        ></div>

        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {/* Column 1: Brand Summary */}
            <div>
                {/* Title: text-xl font-bold text-gray-300 */}
                <h3 className="font-bold text-gray-300 text-xl mb-4">BALAKRISHNA PRESS PARTS</h3>
                {/* Summary Paragraph: text-gray-400 */}
                <p className="text-sm leading-relaxed mb-4 text-gray-400">
                    A trusted name in sheet metal pressings & welded assemblies. IATF
                    16949:2016 certified manufacturer serving automotive and industrial
                    sectors since 2009.
                </p>

                {/* Branding Tag with Pulsing Dot */}
                <div className="flex items-center space-x-2">
                    <CheckCircle size={16} className="text-amber-600" />
                    <span className="text-sm font-semibold text-gray-500">
                        {/* Pulsing Dot Animation (Implemented here for effect) */}
                        <span className="inline-block w-2 h-2 mr-1 bg-amber-600 rounded-full animate-ping-slow"></span>
                        Certified Manufacturing Excellence
                    </span>
                </div>
            </div>

            {/* Column 2: Quick Links (Two-column grid) */}
            <div>
                <h3 className="font-bold text-gray-300 text-xl mb-4">Quick Links</h3>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                    {[
                        { name: 'Home', page: 'home' },
                        { name: 'About Us', page: 'about' },
                        { name: 'Quality', page: 'quality' },
                        { name: 'Infrastructure', page: 'infrastructure' },
                        { name: 'Products', page: 'products' },
                        { name: 'Gallery', page: 'gallery' },
                        { name: 'Contact Us', page: 'contact' },
                    ].map((link) => (
                        <motion.li
                            key={link.name}
                            // Link Animation: whileHover={{ x: 5 }}
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        >
                            {/* Link Styling: text-gray-400, hover:text-white */}
                            <a href="#" onClick={() => onPageChange(link.page)} className="text-gray-400 hover:text-white transition-colors">
                                {link.name}
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </div>

            {/* Column 3: Contact Information */}
            <div>
                <h3 className="font-bold text-gray-300 text-xl mb-4">Contact Info</h3>
                <ul className="space-y-3 text-sm">
                    {/* MapPin Item */}
                    <motion.li
                        className="flex items-start space-x-2"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <MapPin size={16} className="flex-shrink-0 mt-1 text-gray-400" />
                        <span>Plot No.G/23/2, G Block, Phase III, MIDC, Nighoje, Chakan, Pune. 410501</span>
                    </motion.li>

                    {/* Phone Item */}
                    <motion.li
                        className="flex items-start space-x-2"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Phone size={16} className="flex-shrink-0 mt-1 text-gray-400" />
                        <span>+91 9011068793</span>
                    </motion.li>

                    {/* Mail Item */}
                    <motion.li
                        className="flex items-start space-x-2"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Mail size={16} className="flex-shrink-0 mt-1 text-gray-400" />
                        <span>balakrishna_press@yahoo.com</span>
                    </motion.li>
                </ul>
            </div>
        </div>

        {/* 3. Copyright Notice (De-emphasized) */}
        <div
            // Separator: border-t border-gray-800
            className="border-t border-gray-800 mt-10 pt-8 text-center relative z-10"
        >
            {/* Text: text-gray-500 (Most muted color) */}
            <p className="text-sm text-gray-500">&copy; 2024 Balakrishna Press Parts. All rights reserved.</p>
        </div>
    </motion.footer>
);

export default Footer;