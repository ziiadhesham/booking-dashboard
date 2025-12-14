"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react'; // 1. Import Icons
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // 2. Add State

    const getLinkClass = (path: string) => {
        const isActive = pathname === path;
        return isActive
            ? "px-6 py-2 rounded-full bg-blue-600 text-white font-medium shadow-md transition-all text-sm block text-center"
            : "px-6 py-2 rounded-full text-gray-600 font-medium hover:bg-gray-100 transition-all text-sm block text-center";
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                {/* Logo Section */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center relative">
                        <Image
                            src="/logo.svg"
                            alt="Tourzina Logo"
                            width={24}
                            height={24}
                            className="text-white"
                        />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Tourzina
                        </h1>
                        <p className="text-xs text-gray-500 font-medium">Premium Travel Experiences</p>
                    </div>
                </div>

                {/* 3. DESKTOP MENU (Hidden on Mobile) */}
                <div className="hidden md:flex items-center gap-2 bg-gray-50 p-1.5 rounded-full border border-gray-100">
                    <Link href="/" className={getLinkClass('/')}>
                        Dashboard
                    </Link>
                    <Link href="/tours" className={getLinkClass('/tours')}>
                        Tours
                    </Link>
                    <Link href="/bookings" className={getLinkClass('/bookings')}>
                        Bookings
                    </Link>
                </div>

                {/* 4. MOBILE HAMBURGER BUTTON (Visible only on Mobile) */}
                <button
                    className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* 5. MOBILE DROPDOWN MENU */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="p-4 space-y-3 flex flex-col items-center">
                            <Link
                                href="/"
                                className={getLinkClass('/')}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/tours"
                                className={getLinkClass('/tours')}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Tours
                            </Link>
                            <Link
                                href="/bookings"
                                className={getLinkClass('/bookings')}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Bookings
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}