import React from 'react';
import { motion } from 'framer-motion';
import {
    Factory,
    Cog,
    Truck,
    Zap,
    Hammer,
    Image as ImageIcon,
    MapPin,
    Building,
    Wrench,
    Camera, // Used in gallery placeholder
    HardHat,
    Users,
    ChevronRight,
    Star,
    Award,
    ChevronDown // Added ChevronDown icon
} from 'lucide-react';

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

/**
 * Reusable component for page sections with title, subtitle, and animation.
 */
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

/**
 * Animation variants for staggering children components.
 */
const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
        }
    }
};

/**
 * Animation variants for individual items sliding up and fading in.
 */
const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

/**
 * Reusable component for gallery items, with image and text.
 */
const GalleryItem = ({ title, description, index }) => (
    <motion.div
        className="p-6 bg-white rounded-xl shadow-lg text-center group"
        variants={itemVariants}
        whileHover={{ scale: 1.03, y: -5 }}
    >
        <motion.div
            // Image Placeholder: Brushed metal gradient
            className="pt-8 h-48 rounded-lg mb-4 overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200 relative cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
        >
            {/* Placeholder Icon: Camera icon (text-gray-700) */}
            <Camera size={64} className="text-gray-700 mb-2" />
            <p className="font-semibold text-sm text-gray-700">{title}</p>
            <p className="text-xs text-gray-600">High-Resolution Image</p>
        </motion.div>
        <motion.h3
            className="text-xl font-semibold text-gray-800 mb-2"
            whileHover={{ scale: 1.02 }}
        >
            {title}
        </motion.h3>
        <p className="text-sm text-gray-600">{description}</p>
    </motion.div>
);

// Data for the detailed tables (omitted for brevity)
const unit1Equipment = [
    { type: 'Power Press', spec: '50T', make: 'Digvijay', qty: '4' },
    { type: 'Pneumatic Press', spec: '75T', make: 'Milap', qty: '3' },
    { type: 'Pneumatic Press', spec: '110T', make: 'Milap', qty: '1' },
    { type: 'Pneumatic Press', spec: '200T', make: 'Milap', qty: '4' },
    { type: 'Pneumatic Press', spec: '300T', make: 'Milap', qty: '1' },
    { type: 'Power Press', spec: '150T', make: 'Mankoo', qty: '1' },
    { type: 'Power Press', spec: '30T', make: 'Local', qty: '2' },
    { type: 'CNC Lathe', spec: 'Chuck 200mm', make: 'MacroTech', qty: '1' },
    { type: 'CO2 Welding Machine', spec: '400A', make: 'Lincoln', qty: '2' },
    { type: 'Projection Welding', spec: '20KVA', make: 'ARO', qty: '1' },
    { type: 'Surface Grinding M/C', spec: '200×600 mm', make: 'Meco', qty: '1' },
    { type: 'Lathe M/C', spec: 'Bed 3 Feet', make: 'Ganesh', qty: '1' },
    { type: 'Radial Type Drilling Machine', spec: '25 mm', make: 'SP', qty: '1' },
    { type: 'Bench Grinder M/C', spec: '0.75 HP', make: 'Ganesh', qty: '1' },
    { type: 'M1tr', spec: '20KVA', make: 'JMC', qty: '1' },
    { type: 'Jig Boring M/C', spec: '1400×2500 mm', make: 'JMC', qty: '1' },
];

const unit2Equipment = [
    { type: 'Pneumatic Press', spec: '1000T', make: 'Izac', qty: '1' },
    { type: 'Pneumatic Press', spec: '800T', make: 'HMT', qty: '1' },
    { type: 'Pneumatic Press', spec: '500T', make: 'Kaushik', qty: '1' },
    { type: 'Pneumatic Press', spec: '350T', make: 'Kaushik', qty: '1' },
    { type: 'Pneumatic Press', spec: '300T', make: 'Kaushik', qty: '3' },
];

const utilityEquipment = [
    { type: 'Overhead Crane', spec: '1 Ton', use: 'Unit-2', qty: '1 Ton' },
    { type: 'Forklift', spec: '3 Ton', use: 'Unit-2', qty: '1' },
    { type: 'Power Generator', spec: '110 KVA', use: 'Unit-1', qty: '1' },
    { type: 'Power Generator', spec: '400 KVA', use: 'Unit-2', qty: '1' },
    { type: 'Screw Compressor', spec: '15 HP', use: 'Unit-1', qty: '2' },
    { type: 'Screw Compressor', spec: '50 HP', use: 'Unit-2', qty: '2' },
];

const toolRoomEquipment = [
    { type: 'Surface Grinding M/C', spec: '300x600 mm', make: 'Meco', qty: '1' },
    { type: 'Lathe Machine', spec: '4ft', make: 'HMT', qty: '2' },
    { type: 'Radial Drilling Machine', spec: '32mm', make: 'Batliboi', qty: '1' },
    { type: 'Shaper Machine', spec: '12 inch', make: 'HMT', qty: '1' },
];

const galleryItems = [
    {
        title: "1000T Pneumatic Press",
        description: "High-tonnage precision pressing for large automotive components in Unit-2."
    },
    {
        title: "Pneumatic Press Line (LPS)",
        description: "Dedicated production line in Unit-1 for Low-Pressure Systems components."
    },
    {
        title: "Unit-2 HPS Tool Room",
        description: "Specialized tool and die development for High-Pressure components."
    },
    {
        title: "CNC Machining Center",
        description: "Precision CNC operations ensuring high accuracy and repeatability."
    },
    {
        title: "Advanced Welding Stations",
        description: "CO2 and Spot welding capabilities for robust assembly fabrication."
    },
    {
        title: "Quality Control Lab",
        description: "CMM and surface roughness testing for stringent quality assurance."
    },
];

/**
 * Reusable component for the detailed machinery tables (Core of Section 3).
 */
const MachineryTable = ({ title, icon, data, tableHeaders, delay }) => {
    return (
        <motion.div
            className="bg-white p-6 rounded-xl shadow-lg border border-gray-300 w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: delay }} // Card Entry Animation
            whileHover={{ scale: 1.01 }}
        >
            {/* Card Header: Metallic Sheen Gradient */}
            <div className="p-4 rounded-lg bg-gradient-to-r from-gray-200 to-gray-100 mb-4 shadow-inner">
                <h3 className="text-xl font-bold flex items-center space-x-2 text-gray-800">
                    {React.cloneElement(icon, { size: 24, className: 'text-gray-600' })}
                    <span>{title}</span>
                </h3>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full text-gray-700">
                    {/* Table Header Row: bg-gray-100 */}
                    <thead className="bg-gray-100">
                    <tr className="text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                        {tableHeaders.map((header, idx) => (
                            <th key={idx} className="py-3 px-4 border-b border-gray-200">{header}</th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {data.map((row, index) => (
                        <motion.tr
                            key={`row-${title}-${index}`}
                            // Table Row: hover:bg-gray-50, Group Hover for Quantity Badge
                            className="border-b group hover:bg-gray-50 transition-colors duration-200"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ delay: delay + (index * 0.05) }} // Row Staggered Entry Animation
                        >
                            <td className="py-2 px-4">{row.type}</td>
                            <td className="py-2 px-4">{row.spec || row.specification || row.use}</td>
                            <td className="py-2 px-4">{row.make || row.use}</td>
                            <td className="py-2 px-4">
                                <span
                                    // Quantity Badge: Outline style with dark border on row hover
                                    className="inline-block px-3 py-0.5 text-xs font-semibold rounded-full border border-gray-400 text-gray-700 transition-colors duration-200 group-hover:border-gray-700 group-hover:bg-gray-200"
                                >
                                    {row.qty}
                                </span>
                            </td>
                        </motion.tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};


/**
 * Main Infrastructure Page component.
 */
const InfrastructurePage = () => (
    <main className="min-h-screen bg-gray-50">
        {/* 1. Hero Section - Digital Blueprint Theme with 3D Flip Animation */}
        <section className="bg-gray-900 py-40 px-6 lg:px-24 relative overflow-hidden text-center text-white">
            {/* Animated Grid Pattern (Digital Blueprint) */}
            <motion.div
                className="absolute inset-0 z-0 opacity-10"
                animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                style={{ backgroundImage: "radial-gradient(rgba(107,114,128,0.2) 1px, transparent 1px), radial-gradient(rgba(107,114,128,0.2) 1px, transparent 1px)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}
            ></motion.div>

            <div className="container mx-auto relative z-10">
                <motion.h1
                    className="text-4xl lg:text-5xl font-extrabold text-white drop-shadow-lg mb-4 leading-tight"
                    // Unique 3D Perspective Flip Animation
                    initial={{ opacity: 0, rotateX: -90, y: 50 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    transition={{ duration: 1.0, ease: "easeOut", perspective: 500, delay: 0.2 }}
                >
                    Infrastructure & Machinery
                </motion.h1>
                <motion.p
                    className="text-gray-300 text-lg lg:text-xl max-w-3xl mx-auto mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    **Two state-of-the-art facilities totaling 36,000 sq.ft**, equipped with a comprehensive inventory of precision manufacturing machinery up to **1000T**.
                </motion.p>
            </div>

            <ScrollCue /> {/* UPDATED SCROLL CUE */}
        </section>

        {/* 2. Manufacturing Facility Overview - Two-Card Structure */}
        <PageSection title="Dual-Facility Manufacturing Overview" subtitle="Dedicated units for Low Pressure Systems (LPS) and High Pressure Systems (HPS)">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Unit 1 - LPS */}
                <motion.div
                    className="p-6 bg-white rounded-xl shadow-lg border-t-4 border-amber-600 border-gray-200"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.02 }}
                >
                    {/* Icon Circle: bg-gray-800, text-gray-300 */}
                    <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-4">
                        <Factory size={40} className="text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 text-center mb-4">Unit-1: LPS Manufacturing (12,000 sq.ft)</h3>
                    <div className="space-y-4">
                        {/* Spec List with Emojis & bg-gray-100 background */}
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">🏭</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Specialization:</span><span className="text-right">Low Pressure Systems (LPS)</span></div></div>
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">📐</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Area:</span><span className="text-right">11,000 sq.ft</span></div></div>
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">⚙️</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Max Pressing:</span><span className="text-right">Up to 300T</span></div></div>
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">🔨</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Key Focus:</span><span className="text-right">Deep draw stamping, precision Machining & Welded Assemblies</span></div></div>
                    </div>
                </motion.div>
                {/* Unit 2 - HPS */}
                <motion.div
                    className="p-6 bg-white rounded-xl shadow-lg border-t-4 border-gray-800 border-gray-200"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.02 }}
                >
                    {/* Icon Circle: bg-gray-800, text-gray-300 */}
                    <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-4">
                        <Cog size={40} className="text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 text-center mb-4">Unit-2: HPS Manufacturing (25,000 sq.ft)</h3>
                    <div className="space-y-4">
                        {/* Spec List with Emojis & bg-gray-100 background */}
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">🏭</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Specialization:</span><span className="text-right">High Pressure Systems (HPS)</span></div></div>
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">📐</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Area:</span><span className="text-right">25,000 sq.ft</span></div></div>
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">⚙️</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Max Pressing:</span><span className="text-right">Up to 1000T</span></div></div>
                        <div className="flex items-center space-x-4 bg-gray-100 rounded-md shadow-sm p-4"><span className="text-lg">🏗️</span><div className="flex justify-between w-full"><span className="font-semibold text-gray-800">Key Focus:</span><span className="text-right">Heavy Gauge Stamping & Tool Development</span></div></div>
                    </div>
                </motion.div>
            </div>
        </PageSection>

        {/* 3. Advanced Machinery & Equipment Section - Four Detailed Tables */}
        <PageSection title="Advanced Machinery & Equipment" subtitle="Comprehensive inventory across both units, structured for precision manufacturing" className="bg-gradient-to-b from-gray-100 to-gray-50">
            <div className="space-y-8">
                {/* Table 1: Unit 1: LPS Manufacturing Equipment */}
                <MachineryTable
                    title="Unit-1: LPS Manufacturing Equipment (Max 300T)"
                    icon={<Wrench />}
                    data={unit1Equipment}
                    tableHeaders={['Type', 'Capacity / Specification', 'Make', 'Quantity']}
                    delay={0.2}
                />

                {/* Table 2: Unit 2: HPS Manufacturing Equipment */}
                <MachineryTable
                    title="Unit-2: HPS Manufacturing Equipment (Max 1000T)"
                    icon={<Zap />}
                    data={unit2Equipment}
                    tableHeaders={['Type', 'Capacity / Specification', 'Make', 'Quantity']}
                    delay={0.4}
                />

                {/* Table 3: Utility & Support Machinery */}
                <MachineryTable
                    title="Utility & Support Machinery (Unit-1 & Unit-2)"
                    icon={<Truck />}
                    data={utilityEquipment}
                    tableHeaders={['Type', 'Specification', 'Use / Location', 'Quantity']}
                    delay={0.6}
                />

                {/* Table 4: Tool Room Machinery */}
                <MachineryTable
                    title="Tool Room Machinery Set Up (Unit-1 & Unit-2)"
                    icon={<Hammer />}
                    data={toolRoomEquipment}
                    tableHeaders={['Type', 'Specification', 'Make', 'Quantity']}
                    delay={0.8}
                />
            </div>
        </PageSection>

        {/* 4. Manufacturing Excellence Gallery Section - Visual Proof */}
        <PageSection title="Manufacturing Excellence Gallery" subtitle="Visual tour of our state-of-the-art facility and precision equipment">
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {galleryItems.map((item, index) => (
                    <GalleryItem
                        key={index}
                        title={item.title}
                        description={item.description}
                        index={index}
                    />
                ))}
            </motion.div>
        </PageSection>
    </main>
);

export default InfrastructurePage;