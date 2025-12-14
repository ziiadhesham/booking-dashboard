"use client";

import { useState } from 'react';
import { Search, MapPin, Clock, Users, Star, Plus, Edit, Trash2, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallBack';
import { TourModal } from '@/components/TourModal';
import { motion, AnimatePresence } from 'framer-motion';

// --- TYPE DEFINITIONS ---
export interface Tour {
    id: number;
    name: string;
    location: string;
    duration: string;
    maxPeople: number;
    price: number;
    rating: number;
    image: string;
    description: string;
    highlights: string[];
    available: boolean;
}

// --- MOCK DATA ---
const initialTours: Tour[] = [
    {
        id: 1,
        name: 'Paris City Explorer',
        location: 'Paris, France',
        duration: '5 days',
        maxPeople: 15,
        price: 1299,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&q=80&w=1080',
        description: 'Experience the magic of Paris with visits to iconic landmarks.',
        highlights: ['Eiffel Tower', 'Louvre Museum'],
        available: true,
    },
    {
        id: 2,
        name: 'Tokyo Adventure',
        location: 'Tokyo, Japan',
        duration: '7 days',
        maxPeople: 12,
        price: 2199,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1640871426525-a19540c45a39?auto=format&fit=crop&q=80&w=1080',
        description: 'Discover the perfect blend of tradition and modernity in Tokyo.',
        highlights: ['Mount Fuji', 'Tea Ceremony'],
        available: true,
    },
    // You can add the rest of your mock data here...
];

export default function ToursPage() {
    const [tours, setTours] = useState<Tour[]>(initialTours);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);

    // Search Logic
    const filteredTours = tours.filter(tour =>
        tour.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Handlers
    const handleAddTour = () => {
        setSelectedTour(null);
        setIsEditMode(false);
        setIsModalOpen(true);
    };

    const handleEditTour = (tour: Tour) => {
        setSelectedTour(tour);
        setIsEditMode(true);
        setIsModalOpen(true);
    };

    const handleDeleteTour = (id: number) => {
        if (confirm('Are you sure you want to delete this tour?')) {
            setTours(tours.filter(tour => tour.id !== id));
        }
    };

    const handleSaveTour = (tourData: Omit<Tour, 'id'>) => {
        if (isEditMode && selectedTour) {
            setTours(tours.map(tour =>
                tour.id === selectedTour.id
                    ? { ...tourData, id: tour.id } as Tour
                    : tour
            ));
        } else {
            const newTour = {
                ...tourData,
                id: Math.max(...tours.map(t => t.id), 0) + 1,
            } as Tour;
            setTours([...tours, newTour]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-8">

            {/* 1. Header Section */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                        <Sparkles className="text-purple-600" />
                        Tours Management
                    </h1>
                    <p className="text-gray-500 mt-1">Create and manage your travel packages</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddTour}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-colors"
                >
                    <Plus size={20} />
                    Add New Tour
                </motion.button>
            </div>

            {/* 2. Search Bar */}
            <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="relative"
            >
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder="Search tours by name or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
                />
            </motion.div>

            {/* 3. Tours Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence mode="popLayout">
                    {filteredTours.map((tour, index) => (
                        <motion.div
                            key={tour.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                        >
                            {/* Image Header */}
                            <div className="relative h-56 overflow-hidden">
                                <ImageWithFallback
                                    src={tour.image}
                                    alt={tour.name}
                                    className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                                    <span className="text-sm font-bold text-gray-900">{tour.rating}</span>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-white text-xl font-bold drop-shadow-md">{tour.name}</h3>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-6">
                                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin size={16} className="text-purple-500" />
                                        {tour.location}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock size={16} className="text-blue-500" />
                                        {tour.duration}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Users size={16} className="text-pink-500" />
                                        Max {tour.maxPeople}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Price</p>
                                        <p className="text-xl font-bold text-blue-600">${tour.price}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleEditTour(tour)}
                                            className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteTour(tour.id)}
                                            className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* 4. Empty State */}
            {filteredTours.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-400 text-lg">No tours found matching "{searchQuery}"</p>
                    <button
                        onClick={() => setSearchQuery('')}
                        className="mt-2 text-blue-600 hover:underline"
                    >
                        Clear Search
                    </button>
                </div>
            )}

            {/* 5. Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <TourModal
                        tour={selectedTour}
                        isEdit={isEditMode}
                        onClose={() => setIsModalOpen(false)}
                        onSave={handleSaveTour}
                    />
                )}
            </AnimatePresence>

        </div>
    );
}