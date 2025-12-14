"use client";
import { useState } from 'react';
import { Search, Filter, MoreHorizontal, CalendarCheck, Clock, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { BookingDrawer } from '@/components/BookingDrawer';

// --- MOCK DATA (Copy this for now, later fetch from DB) ---
type Booking = {
    id: string;
    customer: {
        name: string;
        email: string;
        phone: string;
        image: string;
        location: string;
    };
    tour: {
        name: string;
        image: string;
        date: string;
        guests: number;
        price: number;
    };
    status: 'pending' | 'confirmed' | 'cancelled';
    bookedAt: string;
    note?: string;
};

const initialBookings: Booking[] = [
    {
        id: "BK-7829",
        customer: {
            name: "Sarah Miller",
            email: "sarah.m@example.com",
            phone: "+1 (555) 012-3456",
            image: "https://i.pravatar.cc/150?u=sarah",
            location: "New York, USA"
        },
        tour: {
            name: "Paris City Explorer",
            image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80",
            date: "Dec 24, 2025",
            guests: 2,
            price: 2499
        },
        status: "pending",
        bookedAt: "2 hours ago",
        note: "We are celebrating our anniversary! A quiet room would be lovely."
    },
    {
        id: "BK-7830",
        customer: {
            name: "James Chen",
            email: "james.c@example.com",
            phone: "+1 (555) 987-6543",
            image: "https://i.pravatar.cc/150?u=james",
            location: "Toronto, Canada"
        },
        tour: {
            name: "Tokyo Adventure",
            image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80",
            date: "Jan 10, 2026",
            guests: 4,
            price: 4200
        },
        status: "confirmed",
        bookedAt: "1 day ago"
    },
    {
        id: "BK-7831",
        customer: {
            name: "Emma Watson",
            email: "emma.w@example.com",
            phone: "+44 7700 900077",
            image: "https://i.pravatar.cc/150?u=emma",
            location: "London, UK"
        },
        tour: {
            name: "Safari Experience",
            image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
            date: "Feb 15, 2026",
            guests: 2,
            price: 3800
        },
        status: "cancelled",
        bookedAt: "3 days ago"
    }
];

export default function BookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>(initialBookings);
    const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Filter Logic
    const filteredBookings = bookings.filter(b => {
        const matchesStatus = filterStatus === 'all' ? true : b.status === filterStatus;
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch =
            b.customer.name.toLowerCase().includes(searchLower) ||
            b.id.toLowerCase().includes(searchLower);

        return matchesStatus && matchesSearch;
    });

    const handleStatusChange = (id: string, newStatus: 'confirmed' | 'cancelled') => {
        setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
        setSelectedBooking(prev => prev ? { ...prev, status: newStatus } : null);
    };

    return (
        <div className="space-y-8">
            {/* 1. Header & Stats */}
            <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
                    <p className="text-gray-500 mt-1">Manage and review incoming reservations</p>
                </div>
                <div className="flex gap-2">
                    <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                        <span className="font-bold text-gray-700">{bookings.filter(b => b.status === 'pending').length}</span>
                        <span className="text-gray-400 text-sm">Pending</span>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="font-bold text-gray-700">{bookings.filter(b => b.status === 'confirmed').length}</span>
                        <span className="text-gray-400 text-sm">Active</span>
                    </div>
                </div>
            </div>

            {/* 2. Toolbar (Search & Tabs) */}
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between">

                {/* Tabs */}
                <div className="flex p-1 bg-gray-50 rounded-xl">
                    {['all', 'pending', 'confirmed', 'cancelled'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setFilterStatus(tab as any)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${filterStatus === tab
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search booking ID or name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2.5 bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl outline-none transition-all w-full sm:w-64"
                    />
                </div>
            </div>

            {/* 3. The List (Professional & Friendly) */}
            <div className="space-y-4">
                <AnimatePresence>
                    {filteredBookings.map((booking) => (
                        <motion.div
                            key={booking.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={() => setSelectedBooking(booking)}
                            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
                        >
                            <div className="flex items-center justify-between flex-wrap gap-4">

                                {/* Left: Customer Info */}
                                <div className="flex items-center gap-4 min-w-[200px]">
                                    <div className="relative w-12 h-12">
                                        <Image
                                            src={booking.customer.image}
                                            alt={booking.customer.name}
                                            fill
                                            className="rounded-full object-cover"
                                        />
                                        {booking.note && (
                                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 border-2 border-white rounded-full" title="Has special request" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{booking.customer.name}</h3>
                                        <p className="text-sm text-gray-500">{booking.id}</p>
                                    </div>
                                </div>

                                {/* Middle: Trip Info */}
                                <div className="flex-1 min-w-[200px] grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                                            <MapPinIcon size={16} className="text-gray-400 group-hover:text-blue-500" />
                                        </div>
                                        <div className="text-sm">
                                            <p className="font-medium text-gray-900">{booking.tour.name}</p>
                                            <p className="text-gray-500">{booking.tour.guests} Guests</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-purple-50 transition-colors">
                                            <CalendarIcon size={16} className="text-gray-400 group-hover:text-purple-500" />
                                        </div>
                                        <div className="text-sm">
                                            <p className="font-medium text-gray-900">{booking.tour.date}</p>
                                            <p className="text-gray-500">${booking.tour.price}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Status & Action */}
                                <div className="flex items-center gap-4 min-w-[140px] justify-end">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                        {booking.status}
                                    </span>
                                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* 4. The Detail Drawer */}
            <AnimatePresence>
                {selectedBooking && (
                    <BookingDrawer
                        booking={selectedBooking}
                        isOpen={!!selectedBooking}
                        onClose={() => setSelectedBooking(null)}
                        onStatusChange={handleStatusChange}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

// Small Icon Helpers for readability
function MapPinIcon({ size, className }: { size: number, className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
}
function CalendarIcon({ size, className }: { size: number, className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>
}