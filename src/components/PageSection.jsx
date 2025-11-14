// ===========================================================================
//  FILE: src/components/PageSection.jsx
// ===========================================================================
import React from 'react';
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
    Hammer
} from 'lucide-react';

const PageSection = ({ title, children, className = '' }) => (
    <div className={`py-12 px-6 lg:px-24 ${className}`}>
        <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-amber-500 pb-2 mb-8">
            {title}
        </h2>
        {children}
    </div>
);

export default PageSection;
