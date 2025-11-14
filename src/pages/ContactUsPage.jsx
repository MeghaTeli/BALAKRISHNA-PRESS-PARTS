import React from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    Phone,
    MapPin,
    Users,
    QrCode,
    Banknote,
    FileText,
    Shield,
    Factory,
    Award,
    Globe // Icon for Website
} from 'lucide-react';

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

const ContactUsPage = () => (
    <main className="min-h-screen bg-gray-50">

        {/* Contact Us Hero Section - Matches Image Top Banner */}
        <section className="bg-gray-900 py-12 px-6 lg:px-24 relative overflow-hidden text-center text-white">
            <div className="container mx-auto relative z-10">
                <motion.h1
                    className="text-4xl lg:text-5xl font-extrabold text-white drop-shadow-lg mb-2 leading-tight"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Contact Us
                </motion.h1>
                <motion.p
                    className="text-gray-300 text-lg lg:text-xl max-w-3xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    We're here to help. Reach out to us for quotes, inquiries, or partnership opportunities.
                </motion.p>
            </div>
        </section>

        {/* Get In Touch & Send a Message Section - Main Content Area */}
        <div className="py-12 px-6 lg:px-24">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">

                {/* 1. Left Column - Contact Info Cards (Matches Image) */}
                <div className="md:col-span-1 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Get In Touch</h2>

                    {/* Manufacturing Units Card */}
                    <motion.div
                        className="p-4 bg-white rounded-xl shadow-md border border-gray-200"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <div className="flex items-start space-x-4 mb-2">
                            <MapPin size={20} className="text-gray-800 flex-shrink-0 mt-1" />
                            <h4 className="font-bold text-gray-800 text-base">Our Manufacturing Units</h4>
                        </div>
                        <div className="space-y-3 ml-7 text-xs text-gray-600">
                            <p>
                                <span className="font-semibold text-gray-900">Unit-1 (LPS)</span><br />
                                Plot No.G/23/2, G Block, Phase III, MIDC, Nighoje, Chakan, Pune - 410501
                            </p>
                            <p>
                                <span className="font-semibold text-gray-900">Unit-2 (HPS)</span><br />
                                Plot No.PAP-59, Phase III, MIDC Chakan industrial-area, Kuruli, Pune - 410501
                            </p>
                        </div>
                    </motion.div>

                    {/* Phone Number Card */}
                    <motion.div
                        className="p-4 bg-white rounded-xl shadow-md border border-gray-200"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="flex items-start space-x-4">
                            <Phone size={20} className="text-gray-800 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-gray-800 text-base">Phone Number</h4>
                                <p className="text-sm text-gray-600 mt-1">+91 9011068793</p>
                                <p className="text-xs text-gray-500 mt-1">Mon - Sat 9:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Email Addresses Card */}
                    <motion.div
                        className="p-4 bg-white rounded-xl shadow-md border border-gray-200"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <div className="flex items-start space-x-4">
                            <Mail size={20} className="text-gray-800 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-gray-800 text-base">Email Addresses</h4>
                                <p className="text-sm text-gray-600 mt-1">ganiger.pm@bppgroup.co.in</p>
                                <p className="text-sm text-gray-600 mt-1">balakrishna_press@yahoo.com</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Website Card */}
                    <motion.div
                        className="p-4 bg-white rounded-xl shadow-md border border-gray-200"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className="flex items-start space-x-4">
                            <Globe size={20} className="text-gray-800 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-gray-800 text-base">Website</h4>
                                <p className="text-sm text-gray-600 mt-1">https://www.bppgroup.co.in/</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Key Contact Person Card - Amber Highlighted */}
                    <motion.div
                        className="p-4 bg-amber-100 rounded-lg shadow-inner border border-amber-300 flex items-start space-x-4"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <Users size={24} className="text-amber-600 flex-shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold text-gray-800 text-base">Key Contact Person</h4>
                            <p className="text-sm text-gray-800 mt-1">Mr. P.M. Ganiger</p>
                            <p className="text-sm text-gray-600">Partner & Managing Director</p>
                        </div>
                    </motion.div>
                </div>

                {/* 2. Right Column - Contact Form (High Contrast Dark Inputs) */}
                <motion.div
                    className="md:col-span-2 p-8 bg-white rounded-xl shadow-lg border border-gray-200"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Send Us a Message</h3>
                    <p className="text-sm text-gray-600 mb-6">Fill out the form below and we'll get back to you as soon as possible</p>
                    <form className="space-y-4">
                        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.1 }}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Full Name *</label>
                                <input type="text" className="mt-1 block w-full rounded-md border-gray-700 shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-gray-900 text-white" placeholder="Your full name" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email Address *</label>
                                <input type="email" className="mt-1 block w-full rounded-md border-gray-700 shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-gray-900 text-white" placeholder="your.email@company.com" required />
                            </div>
                        </motion.div>
                        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 }}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input type="tel" className="mt-1 block w-full rounded-md border-gray-700 shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-gray-900 text-white" placeholder="+91 9876543210" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Company Name</label>
                                <input type="text" className="mt-1 block w-full rounded-md border-gray-700 shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-gray-900 text-white" placeholder="Your company name" />
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3 }}>
                            <label className="block text-sm font-medium text-gray-700">Subject *</label>
                            <input type="text" className="mt-1 block w-full rounded-md border-gray-700 shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-gray-900 text-white" placeholder="Brief subject of your inquiry" required />
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4 }}>
                            <label className="block text-sm font-medium text-gray-700">Message *</label>
                            <textarea rows="4" className="mt-1 block w-full rounded-md border-gray-700 shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-gray-900 text-white" placeholder="Please describe your requirements, quantity, specifications, or any other details..." required></textarea>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.5 }}>
                            <button
                                type="submit"
                                className="w-full bg-gray-800 text-white font-bold py-3 px-6 rounded-md shadow-lg transition-all duration-300 hover:bg-black transform hover:scale-[1.01]"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Send Message
                            </button>
                        </motion.div>
                    </form>
                </motion.div>
            </div>
        </div>

        {/* Business Information Section - Matches Image */}
        <PageSection title="Business Information" className="bg-gray-50">
            <motion.div
                className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                <motion.div
                    className="p-6 bg-white rounded-xl shadow-md flex items-start space-x-4 border border-gray-200"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.02 }}
                >
                    <Banknote size={24} className="text-gray-800 flex-shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold text-gray-800">Banking Details</h4>
                        <p className="text-sm text-gray-600 mt-1">We are banking with **Canara Bank (Syndicate)**</p>
                    </div>
                </motion.div>
                <motion.div
                    className="p-6 bg-white rounded-xl shadow-md flex items-start space-x-4 border border-gray-200"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.02 }}
                >
                    <FileText size={24} className="text-gray-800 flex-shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold text-gray-800">Tax Information</h4>
                        <p className="text-sm text-gray-600 mt-1">GSTIN NO.: **27AAIFB4601J1Z3**</p>
                    </div>
                </motion.div>
            </motion.div>
        </PageSection>

        {/* Our Location Section - Matches Image */}
        <PageSection title="Our Location" subtitle="Strategically located in the heart of Chakan's industrial hub.">
            <motion.div
                className="container mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
            >
                <div className="relative rounded-xl shadow-lg overflow-hidden h-96 border border-gray-300 bg-gray-100">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <MapPin size={48} className="text-gray-600 mb-2" />
                        <h4 className="font-bold text-gray-700 text-xl">Interactive Map</h4>
                        <p className="text-sm text-gray-600 text-center">MIDC, Nighoje, Chakan, Pune - 410501</p>
                        <p className="text-xs text-gray-500 mt-1">View Directions | Open Map</p>
                    </div>
                </div>
            </motion.div>

            <motion.div
                className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 mt-8 text-center"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                <motion.div className="p-4 bg-white rounded-xl shadow-md border border-gray-200" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <h4 className="font-bold text-gray-800">Industrial Zone</h4>
                    <p className="text-sm text-gray-600">Located in MIDC industrial area</p>
                </motion.div>
                <motion.div className="p-4 bg-white rounded-xl shadow-md border border-gray-200" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <h4 className="font-bold text-gray-800">OEM Proximity</h4>
                    <p className="text-sm text-gray-600">Close to major automotive manufacturers</p>
                </motion.div>
                <motion.div className="p-4 bg-white rounded-xl shadow-md border border-gray-200" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <h4 className="font-bold text-gray-800">Transportation</h4>
                    <p className="text-sm text-gray-600">Easy access to highways and logistics</p>
                </motion.div>
            </motion.div>
        </PageSection>
    </main>
);

export default ContactUsPage;