import React from 'react';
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
    Lock,
    ChevronDown
} from 'lucide-react';

// =========================================================================
// !!! ACTION REQUIRED: DEFINE YOUR LOGO IMPORTS HERE !!!
// Replace the placeholder path/file with your actual logo files.
// NOTE: I am using the same placeholder image for all for code completeness.
// In your real project, you would import 6 unique files.

import logoAvi from '../Images/avi.png'; // Replace with actual path
import logoLinit from '../Images/Lint.png';
import logoMahindra from '../Images/MAHINDCIE.NS_BIG.png';
import logoJbm from '../Images/JBMA.NS_BIG.png';
import logoPmea from '../Images/pmea.png';
import logoAcpl from '../Images/panse-pvt-ltd.jpg';

// =========================================================================

// Reusable Scroll Down Cue Component (Enhanced - White)
const ScrollCue = () => (
    <motion.div
        // FIX: Changed bottom-10 to bottom-0 to anchor it to the very bottom.
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer z-20 pb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
    >
        <span className="text-sm font-semibold text-white mb-1">SCROLL DOWN</span>
        <div className="flex flex-col items-center">
            {/* Arrow 1: Main Bounce */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <ChevronDown size={32} className="text-white" />
            </motion.div>
            {/* Arrow 2: Delayed Bounce */}
            <motion.div
                className="-mt-3 opacity-80" // Slightly overlaps, dimmer
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            >
                <ChevronDown size={32} className="text-white" />
            </motion.div>
            {/* Arrow 3: Further Delayed Bounce */}
            <motion.div
                className="-mt-3 opacity-60" // Further overlaps, dimmer
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            >
                <ChevronDown size={32} className="text-white" />
            </motion.div>
        </div>
    </motion.div>
);

// Reusable component for page sections
const PageSection = ({ title, subtitle, children, className = '' }) => (
    <div className={`py-12 px-6 lg:px-24 ${className}`}>
        <motion.h2
            className="text-3xl font-bold text-gray-800 text-center pb-2 mb-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
        >
            {title}
        </motion.h2>
        {subtitle && (
            <motion.p
                className="text-lg text-center text-gray-700 mb-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                {subtitle}
            </motion.p>
        )}
        {children}
    </div>
);

// Animation variants for staggered items
const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const HomePage = ({ onPageChange }) => (
    <main className="min-h-screen font-inter bg-gray-50">
        {/* 1. Hero Section - Hero Enhanced Animation */}
        <motion.section
            className="bg-gray-900 py-28 px-6 lg:px-24 relative overflow-hidden text-center text-white"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <motion.div
                className="absolute top-10 left-10 opacity-10 text-gray-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            >
                <Wrench size={120} />
            </motion.div>
            <motion.div
                className="absolute bottom-10 right-10 opacity-10 text-gray-500"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, ease: "linear", repeat: Infinity }}
            >
                <Cog size={120} />
            </motion.div>
            {/* Floating Particles effect (as per design rationale) */}
            <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: "radial-gradient(rgba(107,114,128,0.2) 1px, transparent 1px), radial-gradient(rgba(107,114,128,0.2) 1px, transparent 1px)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}></div>


            <div className="container mx-auto relative z-10">
                <motion.h1
                    className="text-4xl lg:text-6xl font-extrabold drop-shadow-lg mb-4 leading-tight"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    A TRUSTED NAME IN <br />
                    <motion.span
                        className="text-gray-100" // text-gray-100
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        SHEET METAL PRESSINGS
                    </motion.span> & <motion.span
                    className="text-gray-200" // text-gray-200 for subtle shade variation
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    WELDED ASSEMBLIES
                </motion.span>
                </motion.h1>
                <motion.p
                    // UPDATED SUBTITLE TEXT to match image
                    className="text-gray-300 text-lg lg:text-xl max-w-3xl mx-auto mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                >
                    IATF16949:2016/ISO9001:2015
                    certified organization, which is engaged in manufacturing of
                    Sheet metal Stampings, machining Components and Welded
                    components, totaling 36,000 sq.ft, serving automotive and industrial sectors since 2009
                </motion.p>

                <motion.div
                    // FIX: Removed mb-16 to pull buttons and badges closer
                    className="flex justify-center space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onPageChange('products')}
                        // Primary CTA: Dark outline button style (as seen in image)
                        className="flex items-center space-x-2 border-2 border-white text-white font-bold py-3 px-6 rounded-md shadow-sm transition-all duration-300 hover:bg-white hover:text-gray-900"
                    >
                        <span>Explore Our Products</span>
                        <ChevronRight />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onPageChange('contact')}
                        // Secondary CTA: Dark filled button style (as seen in image)
                        className="flex items-center space-x-2 bg-gray-800 border-2 border-gray-800 text-white font-bold py-3 px-6 rounded-md shadow-sm transition-colors duration-300 hover:bg-gray-700 hover:border-gray-700"
                    >
                        <span>Get Quote Today</span>
                    </motion.button>
                </motion.div>

                <motion.div
                    className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-300 text-sm mt-8" // Added mt-8 for spacing below CTAs
                    initial="hidden"
                    animate="show"
                    variants={containerVariants}
                >
                    <motion.div
                        className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-md border border-gray-700"
                        variants={itemVariants}
                        whileHover={{ scale: 1.1 }}
                    >
                        <Lock size={20} className="text-amber-600" />
                        <span>IATF 16949:2016</span>
                    </motion.div>
                    <motion.div
                        className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-md border border-gray-700"
                        variants={itemVariants}
                        whileHover={{ scale: 1.1 }}
                    >
                        <Lock size={20} className="text-amber-600" />
                        <span>ISO 9001:2015</span>
                    </motion.div>
                </motion.div>
            </div>

            <ScrollCue /> {/* FIXED SCROLL CUE POSITIONING */}
        </motion.section>

        {/* 2. Stats Section - Light Gray Theme (bg-gray-200) */}
        <section className="bg-gray-200 py-12 px-6 lg:px-24 border-t-4 border-gray-500">
            <motion.div
                className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {[
                    { icon: <BarChart size={40} className="text-gray-300" />, count: '16+', label: 'Years Experience' },
                    { icon: <Factory size={40} className="text-gray-300" />, count: '36,000', label: 'Sq.ft Facility' },
                    { icon: <Cog size={40} className="text-gray-300" />, count: '26+', label: 'Advanced Machines' },
                    { icon: <Users size={40} className="text-gray-300" />, count: '5+', label: 'Key Customers' },
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        // Stat Card: bg-white/70 backdrop-blur-sm
                        className="flex flex-col items-center text-center p-6 bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-gray-300"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -10 }}
                    >
                        <motion.div
                            // Icon Background: bg-gray-800
                            className="bg-gray-800 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4"
                            whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                        >
                            {item.icon}
                        </motion.div>
                        {/* Number Text: text-gray-800 */}
                        <motion.span className="text-4xl font-bold text-gray-800 mt-4" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ type: "spring" }}>{item.count}</motion.span>
                        {/* Label Text: text-gray-600 font-medium */}
                        <p className="text-gray-600 font-medium mt-2">{item.label}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>

        {/* 3. Why Choose Us? Section (UPDATED) */}
        <PageSection title="Why Choose Us?" subtitle="We are preferred by the clients for all kinds of automobile and sheet metal components over our competitors.">
            <motion.div
                // Changed layout to 3 columns (lg:grid-cols-3) to fit 6 points neatly
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {[
                    {
                        icon: <CheckCircle size={48} className="text-amber-600" />,
                        title: 'Product Conformity',
                        text: 'Consistently maintaining conformity in the entire product range.'
                    },
                    {
                        icon: <Sprout size={48} className="text-amber-600" />,
                        title: 'Client-Driven Development',
                        text: 'Regularly incorporating new developments as per the requirements of our clients.'
                    },
                    {
                        icon: <Star size={48} className="text-amber-600" />,
                        title: 'Quality Raw Materials',
                        text: 'Using certified quality raw material in manufacturing.'
                    },
                    {
                        icon: <Hammer size={48} className="text-amber-600" />,
                        title: 'Latest Technology Use',
                        text: 'Use of latest technology in manufacturing processes.'
                    },
                    {
                        icon: <Users size={48} className="text-amber-600" />,
                        title: 'Experienced Professionals',
                        text: 'Experienced professionals for handling the machine and equipment.'
                    },
                    {
                        icon: <LineChart size={48} className="text-amber-600" />,
                        title: 'Competitive Pricing',
                        text: 'Offering highly competitive priced products.'
                    },
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className="p-6 bg-gray-100 rounded-xl shadow-lg border border-gray-300"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -10 }}
                    >
                        <motion.div
                            className="flex justify-center mb-4"
                            whileHover={{ rotate: 360, scale: 1.1, transition: { duration: 0.6 } }}
                        >
                            {item.icon}
                        </motion.div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.text}</p>
                    </motion.div>
                ))}
            </motion.div>
        </PageSection>

        {/* 4. Milestones Timeline Section - Subtle Gradient Theme (from-gray-200 to-gray-100) */}
        <PageSection title="Our Growth Journey" subtitle="Key milestones that shaped our success story." className="bg-gradient-to-b from-gray-200 to-gray-100">
            <div className="relative">
                {/* Timeline Line: bg-gradient-to-b from-gray-700 to-gray-500 */}
                <motion.div
                    className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-gray-700 to-gray-500"
                    initial={{ height: 0 }}
                    whileInView={{ height: '100%' }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    style={{ height: '100%' }}
                ></motion.div>

                <div className="flex flex-col items-center">
                    {/* Milestones */}
                    {[
                        { year: '2009', title: 'Company Established', text: 'Founded in MIDC Bhosari with a focus on sheet metal and welded assemblies.' },
                        { year: '2012', title: 'ISO 9001:2015 Certification', text: 'Achieved international quality management standards by TUV.' },
                        { year: '2016', title: 'Own Plant & IATF Certification', text: 'Shifted to 11,000 sq.ft facility and obtained IATF certification.' },
                        { year: '2021', title: 'Annual Sales 8 CR', text: 'Achieved significant growth targeting to become OEM vendor.' },
                    ].map((milestone, index) => (
                        <motion.div
                            key={index}
                            className={`flex items-center w-full my-6 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                        >
                            <div className="w-1/2 p-4 text-gray-700">
                                <div
                                    // Milestone Card: bg-white/70 backdrop-blur-sm shadow-md
                                    className={`bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-6 ${index % 2 === 0 ? 'mr-auto' : 'ml-auto'}`}
                                >
                                    {/* Year Text: text-gray-700 */}
                                    <motion.h3
                                        className="text-2xl font-bold text-gray-700"
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true, amount: 0.5 }}
                                        transition={{ type: "spring", stiffness: 200, delay: index * 0.2 + 0.5 }}
                                    >
                                        {milestone.year}
                                    </motion.h3>
                                    <h4 className="text-lg font-semibold text-gray-800 mt-2">{milestone.title}</h4>
                                    <p className="text-sm mt-1 text-gray-600">{milestone.text}</p>
                                </div>
                            </div>
                            {/* Timeline Dot: bg-gray-700 border-white */}
                            <motion.div
                                className="z-10 bg-gray-700 border-2 border-white rounded-full w-4 h-4"
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ type: "spring", stiffness: 200, delay: index * 0.2 + 0.5 }}
                                whileHover={{ scale: 1.5 }}
                            ></motion.div>
                            <div className="w-1/2"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </PageSection>

        {/*5. Customer Showcase Section (Updated with Logos)*/}
        <PageSection title="Our Valuable Customers" subtitle="Trusted partnerships with industry leaders">
            <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-8 text-center max-w-5xl mx-auto"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {[
                    { name: 'AVi Worldwide Pvt. Ltd.', initials: 'AW', logoUrl: logoAvi },
                    { name: 'Linit Exports Pvt. Ltd.', initials: 'LE', logoUrl: logoLinit },
                    { name: 'Mahindra CIE', initials: 'MC', logoUrl: logoMahindra },
                    { name: 'JBM Ltd.', initials: 'JH', logoUrl: logoJbm },
                    { name: 'PMEA Group', initials: 'SM', logoUrl: logoPmea },
                    { name: 'ACPL (Panse)', initials: 'ACPL', logoUrl: logoAcpl },
                ].map((customer, index) => (
                    <motion.div
                        key={index}
                        className="flex flex-col items-center p-6 bg-gradient-to-br from-gray-200 to-white rounded-xl shadow-lg border border-gray-300"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -5 }}
                    >
                        <motion.div
                            // FIX: Increased size to w-24 h-24 for bigger logos
                            className="w-24 h-24 bg-gray-100 flex items-center justify-center rounded-full border-2 border-gray-300 mb-4 overflow-hidden"
                            whileHover={{ rotate: 5 }}
                        >
                            {customer.logoUrl ? (
                                <img
                                    src={customer.logoUrl}
                                    alt={`${customer.name} logo`}
                                    className="w-full h-full object-contain p-2" // p-2 for some padding inside the circle
                                />
                            ) : (
                                // FIX: Increased text size for initials fallback
                                <span className="text-2xl font-bold text-gray-800">{customer.initials}</span>
                            )}
                        </motion.div>
                        <p className="text-sm font-semibold text-gray-800">{customer.name}</p>
                    </motion.div>
                ))}
            </motion.div>
        </PageSection>

        {/*6. Final Call-to-Action (CTA) Section - Visual Bookend (bg-gray-900) */}
        <section className="bg-gray-900 text-white py-20 px-6 lg:px-24">
            <div className="container mx-auto text-center">
                <motion.h2
                    className="text-4xl font-bold mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    Ready to Work With Us?
                </motion.h2>
                <motion.p
                    className="text-gray-300 text-lg max-w-3xl mx-auto mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Experience world-class manufacturing quality with IATF 16949:2016 certified processes.
                    From design to delivery, we ensure excellence at every step.
                </motion.p>
                <motion.div
                    className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onPageChange('contact')}
                        // Primary CTA: bg-amber-600, hover:bg-amber-700
                        className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-colors duration-300"
                    >
                        Request Quote
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onPageChange('infrastructure')}
                        // Secondary CTA: border-gray-400, text-white (or text-gray-300), hover:bg-gray-400, hover:text-gray-900
                        className="border-2 border-gray-400 text-gray-300 font-bold py-3 px-6 rounded-full transition-all duration-300 hover:bg-gray-400 hover:text-gray-900"
                    >
                        Tour Our Facility
                    </motion.button>
                </motion.div>
            </div>
        </section>
    </main>
);

export default HomePage;