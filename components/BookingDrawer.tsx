"use client";
import { X, Phone, Mail, MapPin, Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Booking {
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
    note?: string;
    bookedAt: string;
}

interface BookingDrawerProps {
    booking: Booking | null;
    isOpen: boolean;
    onClose: () => void;
    onStatusChange: (id: string, newStatus: 'confirmed' | 'cancelled') => void;
}

export function BookingDrawer({ booking, isOpen, onClose, onStatusChange }: BookingDrawerProps) {
    if (!booking) return null;

    return (
        <>
            {/* 1. Dark Background Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                />
            )}

            {/* 2. The Slide-Over Panel */}
            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: isOpen ? 0 : "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-gray-100"
            >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <h2 className="text-lg font-bold text-gray-900">Booking Details</h2>
                    <button onClick={onClose} className="p-2 hover:bg-white bg-gray-100 rounded-full transition-all text-gray-500 hover:text-gray-900">
                        <X size={20} />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">

                    {/* Section A: Customer Identity (Friendly & Human) */}
                    <div className="text-center">
                        <div className="relative w-24 h-24 mx-auto mb-4">
                            <Image
                                src={booking.customer.image}
                                alt={booking.customer.name}
                                fill
                                className="object-cover rounded-full border-4 border-white shadow-lg"
                            />
                            <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white"></div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{booking.customer.name}</h3>
                        <p className="text-gray-500 text-sm flex items-center justify-center gap-1 mt-1">
                            <MapPin size={14} /> {booking.customer.location}
                        </p>

                        {/* Quick Actions */}
                        <div className="flex justify-center gap-3 mt-5">
                            <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors">
                                <Phone size={16} /> Call
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
                                <Mail size={16} /> Email
                            </button>
                        </div>
                    </div>

                    {/* Section B: The Trip Details */}
                    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Trip Information</h4>
                        <div className="flex gap-4">
                            <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                <Image src={booking.tour.image} alt="Tour" fill className="object-cover" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 line-clamp-1">{booking.tour.name}</h4>
                                <div className="mt-2 space-y-1">
                                    <p className="text-sm text-gray-600 flex items-center gap-2">
                                        <Calendar size={14} className="text-blue-500" /> {booking.tour.date}
                                    </p>
                                    <p className="text-sm text-gray-600 flex items-center gap-2">
                                        <Clock size={14} className="text-orange-500" /> {booking.bookedAt} (Booked)
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                            <div className="text-sm text-gray-500">
                                Total for <span className="font-bold text-gray-900">{booking.tour.guests} Guests</span>
                            </div>
                            <div className="text-lg font-bold text-blue-600">${booking.tour.price}</div>
                        </div>
                    </div>

                    {/* Section C: Important Notes (The "Friendly" Touch) */}
                    {booking.note && (
                        <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={18} />
                                <div>
                                    <h5 className="text-sm font-bold text-yellow-800">Customer Note</h5>
                                    <p className="text-sm text-yellow-700 mt-1">{booking.note}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions (Sticky Bottom) */}
                <div className="p-6 border-t border-gray-100 bg-white space-y-3">
                    {booking.status === 'pending' ? (
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => onStatusChange(booking.id, 'cancelled')}
                                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                            >
                                <XCircle size={18} /> Reject
                            </button>
                            <button
                                onClick={() => onStatusChange(booking.id, 'confirmed')}
                                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                            >
                                <CheckCircle size={18} /> Approve
                            </button>
                        </div>
                    ) : (
                        <div className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 font-bold ${booking.status === 'confirmed' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                            }`}>
                            {booking.status === 'confirmed' ? <CheckCircle size={18} /> : <XCircle size={18} />}
                            Booking {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </div>
                    )}
                </div>
            </motion.div>
        </>
    );
}