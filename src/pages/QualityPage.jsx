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
    Eye,
    Target,
    Lightbulb,
    ChevronDown // Added ChevronDown icon
} from 'lucide-react';

// === Image Imports for Certifications (REMOVED) ===
// import iatfCertificateImage from '../Images/img_2.png'; // Placeholder path
// import isoCertificateImage from '../Images/img_3.png';   // Placeholder path


// Reusable Scroll Down Cue Component (Enhanced with Multiple Arrows, White Color)
const ScrollCue = () => (
    <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer z-20"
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

const QualityPage = () => (
    <main className="min-h-screen bg-gray-50">
        {/* 1. Hero Section - Dark, Focused Tone with "Focus-In" Animation */}
        <section className="bg-gray-900 py-40 px-6 lg:px-24 relative overflow-hidden text-center text-white">
            {/* Animated Background Cog Icon */}
            <motion.div
                className="absolute inset-0 z-0 opacity-10 text-gray-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            >
                <Cog size={150} className="mx-auto" />
            </motion.div>

            <motion.h1
                className="text-4xl lg:text-5xl font-extrabold text-white drop-shadow-lg mb-4 leading-tight relative z-10"
                // Unique "Focus-In" animation
                initial={{ opacity: 0, filter: 'blur(10px)', y: 30 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ duration: 1.0 }}
            >
                Quality Assurance
            </motion.h1>
            <motion.p
                className="text-gray-300 text-lg lg:text-xl max-w-3xl mx-auto mb-8 relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                Committed to delivering excellence through certified quality management systems and rigorous testing procedures
            </motion.p>

            {/* Certification Badges - Outline Style with Inverted Hover Effect */}
            <motion.div
                className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-8 mt-12 text-gray-200 text-sm relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
            >
                <motion.div
                    className="px-6 py-2 rounded-full border-2 border-gray-400 text-gray-200 transition-all duration-300 hover:bg-gray-200 hover:text-gray-900 cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                >
                    <span>IATF 16949:2016</span>
                </motion.div>
                <motion.div
                    className="px-6 py-2 rounded-full border-2 border-gray-400 text-gray-200 transition-all duration-300 hover:bg-gray-200 hover:text-gray-900 cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                >
                    <span>ISO 9001:2015</span>
                </motion.div>
            </motion.div>

            <ScrollCue /> {/* ADDED SCROLL CUE */}
        </section>

        {/* 2. Certifications Section - Plaque-like Cards with Images */}
        <PageSection title="Our Certifications" subtitle="International quality standards that validate our commitment">
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {/* IATF 16949:2016 Card */}
                <motion.div
                    className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg border border-gray-300"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div whileHover={{ rotate: 360, transition: { duration: 0.6 } }}>
                        {/* Icon Circle: bg-gray-800, text-gray-300 */}
                        <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
                            <Award size={48} className="text-gray-300" />
                        </div>
                    </motion.div>

                    {/* Certification Image for IATF (REMOVED) */}
                    {/*
                    <img
                        src={iatfCertificateImage}
                        alt="IATF 16949:2016 Certificate"
                        className="w-full h-auto rounded-lg shadow-md mb-4 border border-gray-200"
                    />
                    */}

                    <h3 className="text-xl font-semibold text-gray-800 mb-2">IATF 16949:2016</h3>
                    <p className="text-sm text-gray-600">Certificate Number: 0450454</p>
                    <p className="text-sm text-gray-600">Expiry Date: May 18, 2025</p>
                    <p className="text-sm mt-4 text-gray-700">Automotive Quality Management System certification ensuring consistent quality in automotive manufacturing processes.</p>
                </motion.div>

                {/* ISO 9001:2015 Card */}
                <motion.div
                    className="p-6 bg-gradient-to-br from-gray-200 to-white rounded-xl shadow-lg border border-gray-300"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div whileHover={{ rotate: 360, transition: { duration: 0.6 } }}>
                        {/* Icon Circle: bg-gray-800, text-gray-300 */}
                        <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
                            <Shield size={48} className="text-gray-300" />
                        </div>
                    </motion.div>

                    {/* Certification Image for ISO (REMOVED) */}
                    {/*
                    <img
                        src={isoCertificateImage}
                        alt="ISO 9001:2015 Certificate"
                        className="w-full h-auto rounded-lg shadow-md mb-4 border border-gray-200"
                    />
                    */}

                    <h3 className="text-xl font-semibold text-gray-800 mb-2">ISO 9001:2015</h3>
                    <p className="text-sm text-gray-600">Certificate Number: FM 760637</p>
                    <p className="text-sm text-gray-600">Valid Until: 2025</p>
                    <p className="text-sm mt-4 text-gray-700">International Quality Management System standard demonstrating our ability to consistently provide products meeting customer requirements.</p>
                </motion.div>
            </motion.div>
        </PageSection>

        {/* 3. Quality Policy Section - Single Large Card (bg-gradient-to-br from-gray-200 to-white) */}
        <PageSection title="Our Quality Policy" className="bg-gray-100">
            <motion.div
                className="prose max-w-none text-gray-700 p-8 bg-gradient-to-br from-gray-200 to-white rounded-xl shadow-lg border border-gray-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <p>
                    <span className="text-lg font-bold text-amber-600">The management of Balakrishna Press Parts</span> is committed to manufacturing and supplying high-quality sheet metal components, machined parts, and welded assemblies that consistently meet or exceed customer expectations and regulatory requirements.
                </p>
                <h4 className="font-bold text-gray-800 mb-2">We achieve this with emphasis on:</h4>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                    <li>**Continual improvement** by doing right at first time through team work, training & employee Involvement.</li>
                    <li>Preventing **non-conformity and defects** in all manufacturing processes.</li>
                    <li>Ensuring compliance to all applicable **regulatory and customer requirements**.</li>
                    <li>Providing adequate resources and leadership for the **effective implementation** of the QMS.</li>
                </ul>
                <p>Our commitment is to operational excellence and customer satisfaction in all our endeavors.</p>
            </motion.div>
        </PageSection>

        {/* 4. Vision & Mission Section - Reusing "Plaque" Card Style */}
        <PageSection title="Our Vision & Mission" subtitle="Connecting our strategic goals directly to our quality mandate.">
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {/* Vision Card (Eye Icon) */}
                <motion.div
                    className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg border border-gray-300"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                >
                    <motion.div whileHover={{ rotate: 360, transition: { duration: 0.6 } }}>
                        <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
                            <Eye size={48} className="text-gray-300" />
                        </div>
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Vision</h3>
                    <p className="text-sm text-gray-700">To be the most trusted and preferred partner for automotive and industrial manufacturing solutions, recognized globally for our commitment to quality, innovation, and customer satisfaction.</p>
                </motion.div>

                {/* Mission Card (Target Icon) */}
                <motion.div
                    className="p-6 bg-gradient-to-br from-gray-200 to-white rounded-xl shadow-lg border border-gray-300"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                >
                    <motion.div whileHover={{ rotate: 360, transition: { duration: 0.6 } }}>
                        <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
                            <Target size={48} className="text-gray-300" />
                        </div>
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Mission</h3>
                    <p className="text-sm text-gray-700">To deliver superior quality sheet metal components and assemblies through continuous innovation, advanced technology, and a skilled workforce, while maintaining the highest standards of customer service and operational excellence.</p>
                </motion.div>
            </motion.div>
        </PageSection>

        {/* 5. Quality Control Instruments Table - Data Focus */}
        <PageSection title="Quality Control Instruments" subtitle="Tangible proof of our commitment: precision instruments ensuring accurate measurements." className="bg-gray-100">
            <motion.div
                className="overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-200"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <table className="min-w-full">
                    <thead>
                    <tr
                        className="bg-gradient-to-r from-gray-200 to-gray-300 text-left text-sm font-semibold text-gray-800 uppercase tracking-wider"
                    >
                        <th className="py-3 px-4 border-b">Instrument</th>
                        <th className="py-3 px-4 border-b">Range/Specification</th>
                        <th className="py-3 px-4 border-b">Make</th>
                    </tr>
                    </thead>
                    <tbody>
                    {[
                        { inst: 'Digital Vernier Caliper', spec: '0-300mm', make: 'Mitutoyo' },
                        { inst: 'Digital Micrometer', spec: '0-25mm, 25-50mm, 50-75mm', make: 'Mitutoyo' },
                        { inst: 'Height Gauge', spec: '0-600mm', make: 'Mitutoyo / Baker' },
                        { inst: 'Dial Indicator', spec: '0-10mm', make: 'Mitutoyo' },
                        { inst: 'Surface Plate', spec: '900x600mm', make: 'Apex / Own' },
                        { inst: 'Surface Roughness Tester', spec: 'Ra 0.02-40μm', make: 'Taylor Hobston' },
                        { inst: 'Coordinate Measuring Machine (CMM)', spec: '500x400x300mm', make: 'Zeiss' },
                        { inst: 'Master Gauges / Setting Standards', spec: 'Various sizes', make: 'Custom Made' },
                        { inst: 'Bevel Protector', spec: '0° to 360°', make: 'Mitutoyo' },
                        { inst: 'Radius Gauge', spec: '1-7mm, 7.5-15mm', make: 'Mitutoyo' },
                        { inst: 'Thread Pitch Gauge', spec: 'M3-M30', make: 'Standard' },
                    ].map((row, index) => (
                        <motion.tr
                            key={`row-${index}`}
                            className="border-b hover:bg-gray-50 text-gray-700"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <td className="py-4 px-4">{row.inst}</td>
                            <td className="py-4 px-4">{row.spec}</td>
                            <td className="py-4 px-4">{row.make}</td>
                        </motion.tr>
                    ))}
                    </tbody>
                </table>
            </motion.div>
        </PageSection>

        {/* 6. "Why Choose Us" Section - Scannable Summary */}
        <PageSection title="Why Choose Us?" subtitle="Six core benefits that define our manufacturing partnership.">
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {[
                    { icon: <CheckCircle size={48} />, title: 'Consistent Conformity', text: '100% adherence to customer specifications and quality standards' },
                    { icon: <Shield size={48} />, title: 'Quality Raw Materials', text: 'Only premium grade materials sourced from certified suppliers' },
                    { icon: <Star size={48} />, title: 'Experienced Professionals', text: 'Skilled team with decades of manufacturing expertise' },
                    { icon: <Award size={48} />, title: 'Advanced Testing', text: 'State-of-the-art quality control and testing equipment' },
                    { icon: <Target size={48} />, title: 'Zero Defect Philosophy', text: 'Continuous improvement and defect prevention approach' },
                    { icon: <Eye size={48} />, title: 'Rigorous Inspection', text: 'Multi-stage quality checks throughout the production process' },
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className={`p-6 bg-white rounded-xl shadow-lg border border-gray-200`}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -5 }}
                    >
                        <motion.div whileHover={{ rotate: 360, transition: { duration: 0.6 } }}>
                            <div className={`w-16 h-16 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-4`}>
                                {React.cloneElement(item.icon, { className: 'text-gray-300' })}
                            </div>
                        </motion.div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.text}</p>
                    </motion.div>
                ))}
            </motion.div>
        </PageSection>
    </main>
);

export default QualityPage;