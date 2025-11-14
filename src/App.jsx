import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import QualityPage from './pages/QualityPage';
import InfrastructurePage from './pages/InfrastructurePage';
import ProductsPage from './pages/ProductsPage';
import ContactUsPage from './pages/ContactUsPage';
import GalleryPage from './pages/GalleryPage'; // <-- NEW IMPORT
import './index.css';

const App = () => {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage onPageChange={setCurrentPage} />;
            case 'about':
                return <AboutUsPage />;
            case 'quality':
                return <QualityPage />;
            case 'infrastructure':
                return <InfrastructurePage />;
            case 'products':
                return <ProductsPage />;
            case 'gallery': // <-- NEW CASE
                return <GalleryPage />;
            case 'contact':
                return <ContactUsPage />;
            default:
                return <HomePage onPageChange={setCurrentPage} />;
        }
    };

    return (
        <div className="bg-white text-gray-900 font-sans leading-normal tracking-normal">
            <Header currentPage={currentPage} onPageChange={setCurrentPage} />
            {renderPage()}
            <Footer onPageChange={setCurrentPage} /> {/* Ensure Footer can change pages */}
        </div>
    );
};

export default App;