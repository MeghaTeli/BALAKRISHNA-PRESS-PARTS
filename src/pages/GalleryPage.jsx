import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Factory,
    Cog,
    Wrench,
    Zap,
    Hammer,
    ImageIcon,
    MapPin,
    CheckCircle,
    LayoutGrid,
    List,
    Camera,
    HardHat,
    Shield,
    Award,
    Building
} from 'lucide-react';

/**
 * Utility function to render a common PageSection
 */
const PageSection = ({ title, subtitle, children, className = '' }) => (
    // Removed container mx-auto from PageSection wrapper to increase content width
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

// --- ANIMATION VARIANTS ---
const containerVariants = {
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.3 } }
};

// --- DATA STRUCTURE: galleryItems ARRAY (Using new visual motifs) ---
const galleryItems = [
    // --- FACILITIES ---
    { id: 1, category: 'facilities', title: 'Unit-1 Manufacturing Facility', description: '11,000 sq.ft LPS manufacturing facility with modern infrastructure.', location: 'Unit-1, Nighoje, Chakan', specs: 'Total Area: 12,000 sq.ft | Built-up: 11,000 sq.ft', icon: <Factory size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 2, category: 'facilities', title: 'Unit-2 HPS Manufacturing Plant', description: '25,000 sq.ft state-of-the-art HPS manufacturing facility.', location: 'Unit-2, Kuruli, Chakan', specs: 'Total Area: 25,000 sq.ft | Built-up: 20,000 sq.ft', icon: <Factory size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 3, category: 'facilities', title: 'Unit-1 Exterior View', description: 'Complete exterior view showing parking and entrance area.', location: 'Unit-1, MIDC Chakan', specs: 'Professional facility with modern amenities', icon: <Building size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 4, category: 'facilities', title: 'Unit-2 Industrial Complex', description: 'Large-scale industrial facility for heavy-duty manufacturing.', location: 'Unit-2, MIDC Chakan', specs: 'High bay construction with 10T overhead crane', icon: <Building size={32} className="text-gray-300" />, color: 'bg-gray-700' },

    // --- PRODUCTION EQUIPMENT ---
    { id: 5, category: 'machinery', title: 'Pneumatic Press 1000T', description: 'High-capacity pneumatic press for HPS manufacturing', location: 'Unit-2', specs: 'Capacity: 1000T | Bed: 2800x1800mm | Maker: JP&C', icon: <Hammer size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 6, category: 'machinery', title: 'Pneumatic Press 800T', description: 'Heavy-duty pneumatic press for large components', location: 'Unit-2', specs: 'Capacity: 800T | Bed: 2600x1600mm | Maker: HMT', icon: <Hammer size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 7, category: 'machinery', title: 'CNC Machine Center', description: 'Precision CNC machining for complex components', location: 'Unit-1', specs: 'Chuck: ø250mm | Length: 450mm | Maker: ACE', icon: <Cog size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 8, category: 'machinery', title: 'Shearing Machine 3000mm', description: 'Large capacity sheet metal shearing machine', location: 'Unit-1', specs: 'Capacity: 3000x16mm | Maker: Eshwari', icon: <Wrench size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 9, category: 'machinery', title: 'Pneumatic Press 300T', description: 'Medium capacity pneumatic press for versatile operations', location: 'Unit-1', specs: 'Capacity: 300T | Bed: 1000x1000mm | Maker: Mayap', icon: <Hammer size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 10, category: 'machinery', title: 'Pneumatic Press 150T (2 Units)', description: 'Multiple 150T pneumatic presses for production efficiency', location: 'Unit-1', specs: 'Capacity: 150T | Bed: 750x450mm | Quantity: 2 Units', icon: <Hammer size={32} className="text-gray-300" />, color: 'bg-gray-800' },

    // --- PRODUCTS ---
    { id: 11, category: 'products', title: 'Sheet Metal Press Components', description: 'Various automotive sheet metal pressed components', location: 'Production Sample', specs: 'Material: Steel/Aluminum | Tolerance: ±0.1mm', icon: <Shield size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 12, category: 'products', title: 'CNC Machined Parts', description: 'Precision CNC machined components with tight tolerances', location: 'Production Sample', specs: 'Material: Steel/Aluminum | Tolerance: ±0.05mm', icon: <Shield size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 13, category: 'products', title: 'Welded Assemblies', description: 'Multi-component welded assemblies for automotive industry', location: 'Production Sample', specs: 'Multi-stage manufacturing with welding operations', icon: <Shield size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 14, category: 'products', title: 'HPS Automotive Components', description: 'Large automotive components from Unit-2 HPS production', location: 'Unit-2 Production', specs: 'High strength automotive parts for major OEMs', icon: <Shield size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 15, category: 'products', title: 'Complex Sheet Metal Assemblies', description: 'Multi-component welded assemblies for automotive industry', location: 'Production Sample', specs: 'Multi-stage manufacturing with welding operations', icon: <Shield size={32} className="text-gray-300" />, color: 'bg-gray-700' },

    // --- INSIDE OUR COMPANY ---
    { id: 16, category: 'inside', title: 'Production Floor Unit-1', description: 'Active production floor with multiple press machines', location: 'Unit-1 Production Area', specs: 'Well-organized production layout with sorting systems', icon: <HardHat size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 17, category: 'inside', title: 'Conference Room', description: 'Modern conference room for client meetings', location: 'Unit-1 Administration Area', specs: 'Professional meeting space with presentation facilities', icon: <HardHat size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 18, category: 'inside', title: 'Plant Head Cabin', description: 'Executive office space for plant management', location: 'Unit-1 Administration Area', specs: 'Modern office infrastructure for management operations', icon: <HardHat size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 19, category: 'inside', title: 'Quality Control Cabin', description: 'Dedicated space for quality control operations', location: 'Unit-1', specs: 'Quality documentation and control center', icon: <CheckCircle size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 20, category: 'inside', title: 'Accounts Department', description: 'Finance and accounts office with modern facilities', location: 'Unit-1 Administration Area', specs: 'Complete financial operations center', icon: <HardHat size={32} className="text-gray-300" />, color: 'bg-gray-800' },

    // --- QUALITY CONTROL ---
    { id: 21, category: 'quality', title: 'Quality Inspection Lab', description: 'Precision measurement and quality control laboratory', location: 'Unit-1', specs: 'Advanced measuring instruments and testing equipment', icon: <CheckCircle size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 22, category: 'quality', title: 'Surface Grinding Machine', description: 'Precision surface grinding for quality finishing', location: 'Tool Room', specs: 'Size: 300x600mm | Maker: Stone', icon: <Wrench size={32} className="text-gray-300" />, color: 'bg-gray-800' },
    { id: 23, category: 'quality', title: 'Drilling & Machining Setup', description: 'Precision drilling and machining operations', location: 'Tool Room', specs: 'Various drilling and machining capabilities', icon: <Wrench size={32} className="text-gray-300" />, color: 'bg-gray-700' },
    { id: 24, category: 'quality', title: 'Lathe Machine Operations', description: 'Traditional lathe machining for precision components', location: 'Tool Room', specs: 'Bed: 6 Feet | Maker: Godrej', icon: <Wrench size={32} className="text-gray-300" />, color: 'bg-gray-800' },
];

const categoryMap = {
    all: 'All Photos',
    facilities: 'Manufacturing Facilities',
    machinery: 'Production Equipment',
    products: 'Our Products',
    inside: 'Inside Our Company',
    quality: 'Quality Control',
};
const categories = Object.keys(categoryMap);


// --- GALLERY ITEM COMPONENT (Grid View) ---
const GalleryItemGrid = ({ item }) => (
    <motion.div
        key={item.id}
        variants={itemVariants}
        layout
        exit="exit" // Important for AnimatePresence
        className="p-4 bg-white rounded-xl shadow-lg text-center group border border-gray-200"
        whileHover={{ scale: 1.03, y: -5 }}
    >
        {/* Image Placeholder: Metallic Gradient (Design Rationale) */}
        <div
            className={`h-40 rounded-lg mb-4 overflow-hidden flex flex-col items-center justify-center relative bg-gradient-to-br from-gray-200 to-gray-300`}
            style={{ backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : 'none' }}
        >
            <div className="p-2 rounded-full bg-gray-800/80 mb-2">{item.icon}</div>
            <p className="text-xl font-semibold text-gray-800">{item.title}</p>
            <p className="text-xs text-gray-700">{item.location}</p>
            {/* Category Badge - bg-gray-200 */}
            <span className="absolute top-2 right-2 bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">{categoryMap[item.category]}</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-amber-600 transition-colors">{item.title}</h3>
        <p className="text-sm text-gray-600">{item.description}</p>
        {/* Specs as technical metadata */}
        <p className="text-xs text-gray-400 mt-2 border-t border-gray-100 pt-2">{item.specs.split('|')[0].trim()}</p>
    </motion.div>
);

// --- GALLERY ITEM COMPONENT (List View) ---
const GalleryItemList = ({ item }) => (
    <motion.div
        key={item.id}
        variants={itemVariants}
        layout
        exit="exit"
        className="p-4 bg-white rounded-xl shadow-lg flex flex-col md:flex-row items-center border border-gray-200"
        whileHover={{ scale: 1.02 }}
    >
        {/* Image Area: Dark icon/color theme */}
        <div
            className={`w-full md:w-1/4 h-32 md:h-auto rounded-lg mb-4 md:mb-0 md:mr-6 overflow-hidden flex flex-col items-center justify-center relative ${item.color}`}
            style={{ backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : 'none' }}
        >
            <div className="p-2 rounded-full bg-white/20 mb-1">{item.icon}</div>
            <p className="text-xs font-semibold text-white/90">{item.location}</p>
        </div>

        {/* Content Area: Optimized for reading details */}
        <div className="md:w-3/4 text-left">
            <h3 className="text-xl font-bold text-gray-800 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{item.description}</p>
            <span className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full mr-2">{categoryMap[item.category]}</span>
            <p className="text-xs text-gray-400 mt-2 inline">{item.specs.split('|')[0].trim()}</p>
        </div>
    </motion.div>
);


// --- MAIN PAGE COMPONENT ---
const GalleryPage = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [viewType, setViewType] = useState('grid'); // 'grid' or 'list'

    const filteredItems = useMemo(() => {
        if (activeFilter === 'all') {
            return galleryItems;
        }
        return galleryItems.filter(item => item.category === activeFilter);
    }, [activeFilter]);

    const handleFilterChange = (category) => {
        setActiveFilter(category);
    };

    const isFilterActive = (category) => activeFilter === category;
    const isViewActive = (type) => viewType === type;

    const GalleryItemComponent = viewType === 'grid' ? GalleryItemGrid : GalleryItemList;

    const gridLayoutClass = viewType === 'grid'
        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1';

    const stickyTop = 'top-[88px]';

    return (
        // Main container must have a consistent background to prevent layout artifacts
        <main className="min-h-screen bg-gray-50 overflow-x-hidden">
            {/* Hero Section - Dark background for cinematic feel */}
            <section className="bg-gray-900 py-20 px-6 lg:px-24 relative overflow-hidden text-center text-white">
                <motion.div
                    className="absolute top-10 left-10 text-white opacity-5"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, ease: "linear", repeat: Infinity }}
                >
                    <Factory size={120} />
                </motion.div>
                <motion.div
                    className="absolute bottom-10 right-10 text-white opacity-5"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, ease: "linear", repeat: Infinity }}
                >
                    <Camera size={120} />
                </motion.div>

                <div className="container mx-auto relative z-10">
                    <motion.h1
                        className="text-4xl lg:text-5xl font-extrabold text-white drop-shadow-lg mb-4 leading-tight"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Manufacturing Gallery
                    </motion.h1>
                    <motion.p
                        className="text-gray-300 text-lg lg:text-xl max-w-3xl mx-auto mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Explore our state-of-the-art facilities, advanced machinery, and quality products across our **36,000 sq.ft** manufacturing operations
                    </motion.p>
                </div>
            </section>

            {/* 2. Filters and View Controls Section (Sticky UX) */}
            <div
                className={`sticky ${stickyTop} z-40 bg-gray-50/90 backdrop-blur-md border-b border-gray-200 shadow-md`}
            >
                <div className="container mx-auto px-6 lg:px-24 py-4">
                    <div className="flex flex-wrap justify-between items-center">
                        <motion.h3
                            className="text-lg font-semibold text-gray-700 hidden md:block"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            Showing {filteredItems.length} assets.
                        </motion.h3>

                        {/* View Controls Toggle */}
                        <div className="flex space-x-2 p-1 bg-white rounded-full shadow-inner border border-gray-200">
                            <motion.button
                                onClick={() => setViewType('grid')}
                                className={`p-2 rounded-full transition-colors duration-300 ${
                                    isViewActive('grid') ? 'bg-gray-800 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
                                }`}
                                whileTap={{ scale: 0.95 }}
                            >
                                <LayoutGrid size={20} />
                            </motion.button>
                            <motion.button
                                onClick={() => setViewType('list')}
                                className={`p-2 rounded-full transition-colors duration-300 ${
                                    isViewActive('list') ? 'bg-gray-800 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
                                }`}
                                whileTap={{ scale: 0.95 }}
                            >
                                <List size={20} />
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Filter Buttons & Main Gallery Grid */}
            <PageSection title="Visual Assets" subtitle={`Select a category to filter the gallery.`} className="pt-4 pb-12">
                {/* Removed container mx-auto from PageSection children wrapper to maximize width */}
                <div className="mx-auto">
                    {/* Filter Buttons Bar */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-3 mb-10 p-4 bg-gray-100 rounded-xl shadow-inner border border-gray-200"
                        initial="hidden"
                        animate="show"
                        variants={containerVariants}
                    >
                        {categories.map((category, index) => (
                            <motion.button
                                key={category}
                                variants={{ hidden: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, delay: index * 0.05 } } }}
                                onClick={() => handleFilterChange(category)}
                                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${
                                    isFilterActive(category)
                                        ? 'bg-amber-600 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-gray-200'
                                }`}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {categoryMap[category]}
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* Main Gallery Grid with AnimatePresence for fluid filtering */}
                    <motion.div
                        layout
                        className={`grid gap-8 ${gridLayoutClass}`}
                        initial="hidden"
                        animate="show"
                        variants={containerVariants}
                    >
                        <AnimatePresence>
                            {filteredItems.map((item) => (
                                <GalleryItemComponent item={item} key={item.id} />
                            ))}
                        </AnimatePresence>

                        {filteredItems.length === 0 && (
                            <motion.div
                                className="col-span-full text-center p-12 bg-white rounded-xl shadow-lg border border-gray-200"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">No Assets Found</h3>
                                <p className="text-lg text-gray-600">Please try a different filter category.</p>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </PageSection>
        </main>
    );
};

export default GalleryPage;