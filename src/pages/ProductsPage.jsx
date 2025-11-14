import React from 'react';
import { motion } from 'framer-motion';
import {
    Wrench,
    Cog,
    Hammer,
    Shield,
    CheckCircle,
    Zap,
    Award,
    Factory,
    ImageIcon,
    Camera, // Added Camera for the Gallery Placeholder Rationale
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
 * A reusable card component for displaying product information (Spec Sheet).
 */
const ProductCard = ({ icon, title, description, gradientClass, features, applications, specs, index }) => (
    <motion.div
        className="p-6 bg-white rounded-xl shadow-lg border border-gray-200"
        variants={itemVariants}
        whileHover={{ scale: 1.03, y: -5 }}
    >
        <motion.div
            // Icon circle: Dark Metallic Gradient (bg-gradient-to-r from-gray-700 to-gray-800)
            className={`flex items-center justify-center mb-4 text-gray-300 p-4 rounded-xl shadow-inner bg-gradient-to-r from-gray-700 to-gray-800`}
            whileHover={{ scale: 1.05 }}
        >
            <motion.div whileHover={{ rotate: 360, scale: 1.1, transition: { duration: 0.6 } }}>
                {icon}
            </motion.div>
        </motion.div>
        <h3 className="text-2xl font-bold text-gray-800 text-center mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4 text-center">{description}</p>

        {/* Key Features List */}
        <div className="bg-gray-50 p-4 rounded-lg shadow-inner mb-4">
            <h4 className="font-semibold text-gray-800 mb-2">Key Features:</h4>
            <ul className="list-none space-y-1 text-sm text-gray-700">
                {features.map((feature, idx) => (
                    <motion.li
                        key={idx}
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        {/* Bullet Point: bg-gray-600 circle */}
                        <div className="w-2 h-2 rounded-full bg-gray-600 flex-shrink-0"></div>
                        <span>{feature}</span>
                    </motion.li>
                ))}
            </ul>
        </div>

        {/* Applications List (Badges) */}
        <div className="bg-gray-50 p-4 rounded-lg shadow-inner mb-4">
            <h4 className="font-semibold text-gray-800 mb-2">Applications:</h4>
            <div className="flex flex-wrap gap-2 text-sm text-gray-700">
                {applications.map((app, idx) => (
                    <motion.span
                        key={idx}
                        // Badge Component Styling
                        className="bg-gray-300 py-1 px-3 rounded-full font-semibold border border-gray-400"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ type: "spring", delay: idx * 0.05 }}
                    >
                        {app}
                    </motion.span>
                ))}
            </div>
        </div>

        {/* Specifications (Key-Value) */}
        <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
            <h4 className="font-semibold text-gray-800 mb-2">Specifications:</h4>
            <ul className="text-sm space-y-1 text-gray-700">
                {specs.map((spec, idx) => (
                    <motion.li
                        key={idx}
                        className="flex justify-between"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <span className="font-semibold">{spec.label}:</span>
                        <span>{spec.value}</span>
                    </motion.li>
                ))}
            </ul>
        </div>
    </motion.div>
);

/**
 * Product Gallery Item (Placeholder with Metallic Gradient)
 */
const ProductGalleryItem = ({ title, description, index, headerText, headerSubtext }) => {
    return (
        <motion.div
            key={index}
            className="p-6 bg-white rounded-xl shadow-lg text-center"
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -5 }}
        >
            <motion.div
                // Placeholder Image: Metallic Gradient (from-gray-200 to-gray-300)
                className={`rounded-lg mb-4 overflow-hidden flex flex-col items-center justify-center h-40 relative text-white bg-gradient-to-br from-gray-200 to-gray-300`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
            >
                {/* Camera Icon to signify visual asset */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-gray-500/30`}>
                    <Camera size={40} className={`flex-shrink-0 text-gray-700`} />
                </div>
                <span className={`text-xl font-semibold px-4 text-gray-800`}>{headerText}</span>
                <span className={`text-sm px-4 text-gray-600`}>{headerSubtext}</span>
            </motion.div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
        </motion.div>
    );
};

const ProductsPage = () => (
    <main className="min-h-screen bg-gray-50">
        {/* 1. Hero Section - INCREASED SIZE */}
        <section className="bg-gray-900 py-40 px-6 lg:px-24 relative overflow-hidden text-center text-white">
            <motion.div
                className="absolute inset-0 z-0 opacity-10"
                animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                style={{ backgroundImage: "radial-gradient(rgba(107,114,128,0.2) 1px, transparent 1px), radial-gradient(rgba(107,114,128,0.2) 1px, transparent 1px)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}
            ></motion.div>

            <div className="container mx-auto relative z-10">
                <motion.h1
                    className="text-4xl lg:text-5xl font-extrabold text-white drop-shadow-lg mb-4 leading-tight"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Our Products
                </motion.h1>
                <motion.p
                    className="text-gray-300 text-lg lg:text-xl max-w-3xl mx-auto mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    Comprehensive range of precision-manufactured components for automotive and industrial sectors, supported by our **dual LPS (Unit-1) & HPS (Unit-2) facilities**.
                </motion.p>
                {/* Category Badges for Scannable Summary */}
                <motion.div
                    className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-8 mt-12 text-gray-200 text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <div className="bg-gray-800/50 backdrop-blur-sm px-6 py-2 rounded-full border border-gray-700">LPS (Up to 300T)</div>
                    <div className="bg-gray-800/50 backdrop-blur-sm px-6 py-2 rounded-full border border-gray-700">HPS (Up to 1000T)</div>
                    <div className="bg-gray-800/50 backdrop-blur-sm px-6 py-2 rounded-full border border-gray-700">CNC/TORB Machined</div>
                </motion.div>
            </div>

            <ScrollCue /> {/* ADDED SCROLL CUE */}
        </section>

        {/* 2. Product Categories Section - Spec Sheet Cards */}
        <PageSection title="Product Categories" subtitle="Press Components, CNC Machined Parts, and Welded Assemblies">
            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                <ProductCard
                    icon={<Wrench size={48} />}
                    title="PRESS COMPONENTS (LPS/HPS)"
                    description="High-precision sheet metal components, from delicate stampings to heavy-gauge parts up to 1000T."
                    features={['Deep Drawing Components', 'Stamped Parts', 'Formed Components', 'Progressive Die Parts', 'Transfer Die Parts', 'Heavy Gauge HPS Parts']}
                    applications={['Automotive Body Parts', 'Chassis Components', 'Engine Parts', 'Heavy Industrial Supports', 'Truck & Bus Components']}
                    specs={[
                        { label: 'Max Press Capacity', value: 'Up to 1000T' },
                        { label: 'Material Thickness', value: '0.5mm - 12mm' },
                        { label: 'Tolerance', value: '±0.1mm' },
                        { label: 'Surface Finish', value: 'Ra 3.2μm' },
                    ]}
                    index={0}
                />
                <ProductCard
                    icon={<Cog size={48} />}
                    title="CNC MACHINED PARTS"
                    description="Precision machined components manufactured using advanced CNC technology in Unit-1."
                    features={['CNC Milling', 'CNC Turning', 'Multi-axis Machining', 'Complex Geometries', 'Fine Surface Finishes']}
                    applications={['Engine Components', 'Hydraulic Parts', 'Precision Fixtures', 'Custom Machined Parts']}
                    specs={[
                        { label: 'Tolerance', value: '±0.05mm' },
                        { label: 'Surface Finish', value: 'Ra 1.6μm' },
                        { label: 'Material', value: 'Steel, Aluminum, Brass' },
                        { label: 'Max Diameter', value: '200mm' },
                    ]}
                    index={1}
                />
                <ProductCard
                    icon={<Hammer size={48} />}
                    title="WELDED ASSEMBLIES"
                    description="Robust welded and fabricated assemblies, leveraging both CO2 and Spot Welding capabilities."
                    features={['CO2 Welding', 'Spot Welding', 'Projection Welding', 'Precision Fixture Welding', 'Automotive Assemblies']}
                    applications={['Chassis Sub-Assemblies', 'Body-in-White Frames', 'Bracket & Support Structures', 'Custom Fabrication']}
                    specs={[
                        { label: 'Welding Capacity', value: 'Up to 400A (CO2)' },
                        { label: 'Spot Welding', value: 'Up to 150 KVA' },
                        { label: 'Accuracy', value: 'High Fixturing Precision' },
                        { label: 'Material', value: 'MS, SS, HSS' },
                    ]}
                    index={2}
                />
            </motion.div>
        </PageSection>

        {/* 3. Product Gallery Section (Placeholders) */}
        <PageSection title="Product Gallery" subtitle="Examples of our precision-manufactured components" className="bg-gray-100">
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                <ProductGalleryItem
                    index={0}
                    title="Heavy Stamping (HPS Unit-2)"
                    description="Components requiring 1000T capacity and thick material forming."
                    headerText="HPS COMPONENTS"
                    headerSubtext="1000T Capability"
                />
                <ProductGalleryItem
                    index={1}
                    title="Precision Machined Parts (Unit-1)"
                    description="High-tolerance CNC milled and turned components."
                    headerText="CNC MACHINED"
                    headerSubtext="Fine Tolerance"
                />
                <ProductGalleryItem
                    index={2}
                    title="Welded Assemblies"
                    description="Complex assemblies, including chassis and frame structures."
                    headerText="WELDED ASSEMBLIES"
                    headerSubtext="Fabricated Structures"
                />
                <ProductGalleryItem
                    index={3}
                    title="Automotive Component"
                    description="High-volume, high-precision automotive component (LPS)."
                    headerText="LPS PRODUCT"
                    headerSubtext="Automotive Standard"
                />
                <ProductGalleryItem
                    index={4}
                    title="Deep Drawn Part"
                    description="Component requiring deep drawing press technology."
                    headerText="DEEP DRAWING"
                    headerSubtext="Formed Part"
                />
                <ProductGalleryItem
                    index={5}
                    title="Industrial Bracket"
                    description="Heavy-duty industrial mounting bracket (HPS)."
                    headerText="INDUSTRIAL HPS"
                    headerSubtext="Heavy Gauge"
                />
            </motion.div>
        </PageSection>

        {/* 4. Quality Standards Section - Reusing Dark Icon Motif */}
        <PageSection title="Quality Standards" subtitle="All products manufactured according to international quality standards">
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                {[
                    { icon: <Award size={48} className="text-gray-300" />, title: 'IATF 16949', text: 'Automotive Quality', color: 'bg-gray-800' },
                    { icon: <Factory size={48} className="text-gray-300" />, title: 'ISO 9001', text: 'Quality Management', color: 'bg-gray-700' },
                    { icon: <CheckCircle size={48} className="text-gray-300" />, title: '100% Inspection', text: 'Quality Inspection', color: 'bg-gray-800' },
                    { icon: <Zap size={48} className="text-gray-300" />, title: '0 PPM', text: 'Defect Target', color: 'bg-gray-700' },
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className="p-6 bg-white rounded-xl shadow-md border border-gray-200"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -5 }}
                    >
                        <motion.div whileHover={{ rotate: 360, transition: { duration: 0.6 } }}>
                            <div className={`w-16 h-16 ${item.color} rounded-full mx-auto flex items-center justify-center mb-4`}>
                                {item.icon}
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

export default ProductsPage;