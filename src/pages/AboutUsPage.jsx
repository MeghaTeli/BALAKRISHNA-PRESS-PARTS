import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Factory,
    CheckCircle,
    Target,
    Lightbulb,
    User,
    Trophy,
    Briefcase,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Wrench,
    Cog,
    Shield,
    Building,
    LineChart,
    Mail,
    Phone,
    MapPin,
    Award,
    BookOpen,
    BarChart,
    Users,
    Zap,
    Ruler,
    Aperture // Placeholder for a generic icon
} from 'lucide-react';


// === DATA ===

// Combined and simplified milestone data for the new timeline visualization
const companyMilestones = [
    { year: '2009', title: 'Company Establishment', description: 'Rented Premises in Bhosari MIDC, starting with 30T, 50T, 100T Stamping Machine.', icon: <Factory size={20} /> },
    { year: '2012', title: 'ISO 9001:2015 Certified', description: 'ISO 9001:2015 certified by TUV.', icon: <Shield size={20} /> },
    { year: '2014', title: 'In-House Tool Room', description: 'Tool Room & Pneumatic 50T Installed.', icon: <Wrench size={20} /> },
    { year: '2015', title: 'Pneumatic 300T Installed', description: 'Pneumatic 300T Machine Installed.', icon: <Cog size={20} /> },
    { year: '2016', title: 'Shift to Owned Plant', description: 'Shifted to 11,000 Sq. Ft. plant.', icon: <Building size={20} /> },
    { year: '2017', title: 'Capacity Expansion (150T)', description: '2 Nos. Pneumatic 150 Ton Machines Installed.', icon: <Zap size={20} /> },
    { year: '2018', title: 'Capacity Expansion (110T)', description: '2 Nos. Pneumatic 110 Ton Machines Installed.', icon: <Zap size={20} /> },
    { year: '2019', title: 'Pneumatic 75T Installed', description: 'Pneumatic 75 Ton Machine Installed.', icon: <Zap size={20} /> },
    { year: '2020', title: 'Sales Revenue 8 Cr', description: 'Achieved ₹8 Crore sales Revenue.', icon: <LineChart size={20} /> },
    { year: '2021', title: 'IATF 16949 Certified', description: 'IATF 16949-2016 certified by BSI.', icon: <Award size={20} /> },
    { year: '2022', title: 'Target achieved: 18 Cr', description: 'Annual sales target of ₹18 Crore achieved.', icon: <BarChart size={20} /> },
    { year: '2023', title: 'New HPS Plant', description: 'New plant installed for High Pressure System (HPS) components.', icon: <Factory size={20} /> },
    { year: '2024', title: 'Achieved Target: 40 Cr', description: 'Annual sales target of ₹40 Crore achieved.', icon: <BarChart size={20} /> },
    { year: '2025', title: 'Target: ERP & 50 Cr Sales', description: 'Target: ERP Installation and ₹50 Crore sales.', icon: <Ruler size={20} /> },
    { year: '2028', title: 'Target: New Product & 100 Cr Sales', description: 'Target: New Product Added & ₹100 Crore sales.', icon: <Users size={20} /> },
    { year: '2030', title: 'Target: Export Business', description: 'Target to start Export Business.', icon: <Building size={20} /> }
];

const coreValues = [
    { icon: <Shield size={48} className="text-gray-300" />, title: 'Personal and Corporate Integrity', text: 'Maintaining highest ethical standards in all business dealings.' },
    { icon: <LineChart size={48} className="text-gray-300" />, title: 'Economic Value Creation', text: 'Creating sustainable value for customers, partners and stakeholders.' },
    { icon: <Lightbulb size={48} className="text-gray-300" />, title: 'Practical Innovation', text: 'Implementing innovative solutions that deliver real business value.' },
];

const culturalExpectations = [
    'Integrity in all dealings.',
    'Collaboration and Teamwork.',
    'Safety first, always.',
    'Respect for resources and environment.',
    'Accountability for results.'
];


// === Reusable Components and Variants ===

const ScrollCue = () => (
    <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
    >
        <span className="text-sm font-semibold text-white mb-1">SCROLL DOWN</span>
        <div className="flex flex-col items-center">
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <ChevronDown size={32} className="text-white" />
            </motion.div>
            <motion.div
                className="-mt-3 opacity-80"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            >
                <ChevronDown size={32} className="text-white" />
            </motion.div>
            <motion.div
                className="-mt-3 opacity-60"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            >
                <ChevronDown size={32} className="text-white" />
            </motion.div>
        </div>
    </motion.div>
);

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

const letterVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.05 } }
};

const splitTitle = (title) => title.split('').map((char, index) => (
    <motion.span key={index} variants={letterVariant}>{char}</motion.span>
));


// --- NEW 3D PARALLAX TIMELINE COMPONENT ---
const ParallaxTimeline = ({ milestones }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const totalSlides = milestones.length;

    const navigate = (direction) => {
        let newIndex = activeIndex + direction;

        // Loop navigation
        if (newIndex < 0) newIndex = totalSlides - 1;
        if (newIndex >= totalSlides) newIndex = 0;

        setActiveIndex(newIndex);
    };

    // Calculate card properties based on position relative to the center
    const getCardProps = (index) => {
        const offset = index - activeIndex;
        let scale = 1;
        let zIndex = 1;
        let opacity = 1;
        let x = offset * 400; // Base spacing for invisible translation

        if (offset === 0) {
            scale = 1.0;
            zIndex = 10;
        } else if (Math.abs(offset) === 1) {
            scale = 0.8;
            zIndex = 5;
            opacity = 0.8;
            x = offset * 300; // Closer spacing for visible side cards
        } else if (Math.abs(offset) === 2) {
            scale = 0.6;
            zIndex = 1;
            opacity = 0.4;
            x = offset > 0 ? 550 : -550; // Push far edges out
        } else {
            opacity = 0;
            scale = 0.5;
            zIndex = 0;
        }

        return { scale, zIndex, opacity, x, offset };
    };

    return (
        <div className="relative flex flex-col items-center py-20 bg-[#111827] overflow-hidden min-h-[550px]">
            <h2 className="text-center text-4xl lg:text-5xl font-extrabold text-white mb-16">Company Milestones</h2>

            {/* Navigation Arrows */}
            <motion.button
                onClick={() => navigate(-1)}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-30 p-3 bg-gray-800 text-white rounded-full shadow-xl transition-colors hover:bg-amber-600 lg:left-12"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <ChevronLeft size={24} />
            </motion.button>

            {/* Carousel Display Area - Fixed Viewport */}
            <div className="w-full max-w-5xl h-[400px] relative flex justify-center items-center">
                <AnimatePresence initial={false}>
                    {milestones.map((milestone, index) => {
                        const { scale, zIndex, opacity, x } = getCardProps(index);

                        // Only render cards close to the center for performance
                        if (Math.abs(index - activeIndex) > 2 && Math.abs(index - activeIndex) < totalSlides - 2) return null;

                        return (
                            <motion.div
                                key={milestone.year}
                                className="absolute w-80 h-auto p-4 cursor-pointer"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale, opacity, x, zIndex }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                style={{
                                    perspective: 1000,
                                    transformOrigin: 'center center',
                                }}
                            >
                                {/* Milestone Card Content (Industrial Style) */}
                                <div className="p-6 bg-white rounded-xl shadow-2xl border-b-4 border-amber-600 text-center">
                                    {/* Icon */}
                                    <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center text-white bg-gray-800 rounded-full shadow-lg p-3 border-2 border-amber-500">
                                        {milestone.icon}
                                    </div>

                                    {/* Year and Title */}
                                    <h4 className="text-3xl font-extrabold text-gray-800 mb-1">{milestone.year}</h4>
                                    <p className="text-lg font-semibold text-amber-600 mb-3">{milestone.title}</p>

                                    {/* Text Description */}
                                    <p className="text-sm text-gray-600">{milestone.description}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            <motion.button
                onClick={() => navigate(1)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-30 p-3 bg-gray-800 text-white rounded-full shadow-xl transition-colors hover:bg-amber-600 lg:right-12"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <ChevronRight size={24} />
            </motion.button>

            {/* Pagination Dots/Counter */}
            <div className="mt-8 flex items-center space-x-2">
                <span className="text-sm font-semibold text-gray-400">
                    {activeIndex + 1} of {totalSlides}
                </span>
                <div className="flex space-x-1">
                    {milestones.map((_, index) => (
                        <div
                            key={index}
                            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                                index === activeIndex ? 'bg-amber-600 scale-110' : 'bg-gray-700 opacity-50'
                            } cursor-pointer`}
                            onClick={() => setActiveIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};


// === Organizational Structure Section (Using Image Tabs) ===
const OrgStructureImages = () => {
    const [unit, setUnit] = useState('unit1');

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative p-8 border border-gray-200 rounded-xl shadow-xl bg-gray-50"
        >
            {/* Tab/Header styling */}
            <div className="flex justify-center items-center mb-8 bg-gray-200 p-2 rounded-lg shadow-inner">
                {/* Unit-1 Button */}
                <button
                    onClick={() => setUnit('unit1')}
                    className={`p-2 rounded-lg transition-colors flex items-center font-medium mx-2 ${unit === 'unit1' ? 'bg-white text-gray-900 shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-white'}`}
                >
                    Unit-1 (LPS)
                </button>
                {/* Unit-2 Button */}
                <button
                    onClick={() => setUnit('unit2')}
                    className={`p-2 rounded-lg transition-colors flex items-center font-medium mx-2 ${unit === 'unit2' ? 'bg-white text-gray-900 shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-white'}`}
                >
                    Unit-2 (HPS)
                </button>
            </div>


            {/* Organizational Chart Display Area */}
            <div className="overflow-x-auto w-full pb-4">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={unit}
                        initial={{ opacity: 0, x: unit === 'unit1' ? -50 : 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: unit === 'unit1' ? 50 : -50 }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center w-full mx-auto"
                    >
                        {unit === 'unit1' ? (
                            <img
                                src={orgChartUnit1}
                                alt="Organizational Structure for Unit-1"
                                className="w-full h-auto min-w-[800px] border border-gray-300 rounded-lg shadow-inner"
                            />
                        ) : (
                            <img
                                src={orgChartUnit2}
                                alt="Organizational Structure for Unit-2"
                                className="w-full h-auto min-w-[800px] border border-gray-300 rounded-lg shadow-inner"
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </motion.div>
    );
};


// === MAIN PAGE COMPONENT ===

const AboutUsPage = () => (
    <main className="min-h-screen bg-gray-50">

        {/* 1. Hero Section */}
        <motion.section
            className="bg-gray-900 py-40 px-6 lg:px-24 relative overflow-hidden text-center text-white"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* Background Image/Texture Overlay (opacity-10) */}
            <div
                className="absolute inset-0 z-0 opacity-10"
                style={{
                    // Placeholder for subtle industrial background image
                    backgroundImage: "url('industrial-background-placeholder.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            ></div>
            <div className="absolute inset-0 z-0 bg-gray-900/60"></div>
            {/* Gradient Overlay: bg-gradient-to-t from solid bg-gray-900 to transparent */}
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-gray-900 to-transparent"></div>

            <div className="container mx-auto relative z-10">
                <motion.h1
                    className="text-5xl lg:text-7xl font-extrabold text-gray-100 drop-shadow-lg mb-6 leading-tight"
                    initial="hidden"
                    animate="visible"
                    // Animation: Character-by-character reveal (staggerChildren)
                    variants={{ visible: { transition: { staggerChildren: 0.03, delay: 0.2 } } }}
                >
                    {splitTitle("About Balakrishna Press Parts")}
                </motion.h1>
                <motion.p
                    className="text-gray-200 text-xl lg:text-2xl max-w-4xl mx-auto mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                >
                    A legacy of precision and trust, built on over a decade of dedication to sheet metal engineering excellence.
                </motion.p>
            </div>

            <ScrollCue />
        </motion.section>

        {/* 2. Company Overview Section */}
        <PageSection title="Our Foundation" subtitle="Driving automotive and industrial precision since 2009.">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                {/* Left Column - Core Narrative & Stats */}
                <motion.div
                    className="lg:col-span-2 space-y-6"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-4xl font-bold text-gray-800">Engineering Excellence, Certified Trust.</h3>
                    <p className="text-lg text-gray-600">
                        Founded in 2009, Balakrishna Press Parts has grown into a leading manufacturer of sheet metal pressings, machined parts, and welded assemblies. Our success is built on a dual-facility model: **Unit-1 (LPS)** focuses on low-pressure systems and precision machining, while our newer, larger **Unit-2 (HPS)** specializes in high-pressure systems and heavy-gauge stamping up to **1000T**.
                    </p>
                    <p className="text-lg text-gray-600">
                        We are proudly certified under **IATF 16949:2016** and **ISO 9001:2015**, reflecting our unwavering commitment to world-class quality management and continuous process improvement.
                    </p>

                    {/* Stats Boxes with metallic sheen: bg-gradient-to-r from-gray-200 to-gray-300 */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="p-4 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 shadow-md">
                            <h4 className="text-3xl font-extrabold text-gray-800">36,000</h4>
                            <p className="text-sm text-gray-600">Total Sq.ft Facility Area</p>
                        </div>
                        <div className="p-4 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 shadow-md">
                            <h4 className="text-3xl font-extrabold text-gray-800">1000T</h4>
                            <p className="text-sm text-gray-600">Max Press Capacity (Unit-2 HPS)</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column - Four Icon Cards (Visual Motif) */}
                <motion.div
                    className="lg:col-span-1 grid grid-cols-2 gap-6"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={containerVariants}
                >
                    {[
                        { icon: <Factory size={32} />, title: 'Two Dedicated Units', text: 'LPS (Unit-1) & HPS (Unit-2)' },
                        { icon: <Trophy size={32} />, title: 'Certified Quality', text: 'IATF 16949:2016 & ISO 9001:2015' },
                        { icon: <Cog size={32} />, title: 'Advanced Technology', text: 'CNC, Welding, & Precision Tooling' },
                        { icon: <Building size={32} />, title: 'Strategic Location', text: 'MIDC Chakan, Pune Industrial Hub' },
                    ].map((card, index) => (
                        <motion.div
                            key={index}
                            className="p-4 bg-white rounded-xl shadow-lg border border-gray-100 text-center"
                            variants={itemVariants}
                            whileHover={{ scale: 1.05 }}
                        >
                            {/* Icon Circle: bg-gradient-to-r from-gray-700 to-gray-800 */}
                            <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-full bg-gradient-to-r from-gray-700 to-gray-800 shadow-md">
                                {React.cloneElement(card.icon, { className: 'text-gray-300' })}
                            </div>
                            <h4 className="text-sm font-semibold text-gray-800">{card.title}</h4>
                            <p className="text-xs text-gray-600 mt-1">{card.text}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </PageSection>

        {/* 3. Milestones Timeline Section (3D Parallax Timeline) */}
        <div className="bg-gray-100">
            <ParallaxTimeline milestones={companyMilestones} />
        </div>



        {/* 5. Core Values & Cultural Expectations Section */}
        <PageSection title="Our Core Values" subtitle="The principles that guide our business decisions and operations." className="bg-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Core Values Cards */}
                <motion.div
                    className="grid grid-cols-1 gap-6"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={containerVariants}
                >
                    {coreValues.map((value, index) => (
                        <motion.div
                            key={index}
                            className="p-8 bg-white rounded-xl shadow-lg border-t-4 border-amber-600 border-gray-200 flex items-start space-x-4"
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                        >
                            <motion.div
                                className="w-16 h-16 bg-gray-800 flex-shrink-0 flex items-center justify-center rounded-full shadow-md"
                                whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                            >
                                {value.icon}
                            </motion.div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-800">{value.title}</h4>
                                <p className="text-sm text-gray-600 mt-1">{value.text}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Cultural Expectations List Card */}
                <motion.div
                    className="p-8 bg-white rounded-xl shadow-lg border border-gray-200"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <h4 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                        <Briefcase size={24} className="text-amber-600" />
                        <span>Cultural Expectations</span>
                    </h4>
                    <ul className="space-y-4">
                        {culturalExpectations.map((item, index) => (
                            <motion.li
                                key={index}
                                className="flex items-center p-3 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 shadow-sm"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="w-2 h-2 rounded-full bg-gray-700 mr-3 flex-shrink-0"></div>
                                <span className="text-gray-700 font-medium">{item}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </PageSection>
    </main>
);

export default AboutUsPage;