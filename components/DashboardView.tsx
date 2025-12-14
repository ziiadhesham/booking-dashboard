// src/components/dashboard/DashboardView.tsx
"use client";

import { TrendingUp, TrendingDown, Users, MapPin, DollarSign, Calendar, Sparkles, MoreHorizontal } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion'; // Fixed import for standard version
import { DashboardData } from '@/types/dashboard'; // Import your types

// Helper to map data types to Icons/Colors (Frontend Logic)
const getStatConfig = (type: string) => {
    switch (type) {
        case 'bookings': return { icon: Calendar, color: 'blue', gradient: 'from-blue-500 to-cyan-500' };
        case 'active': return { icon: MapPin, color: 'green', gradient: 'from-green-500 to-emerald-500' };
        case 'customers': return { icon: Users, color: 'purple', gradient: 'from-purple-500 to-pink-500' };
        case 'revenue': return { icon: DollarSign, color: 'orange', gradient: 'from-orange-500 to-red-500' };
        default: return { icon: Calendar, color: 'gray', gradient: 'from-gray-500 to-gray-500' };
    }
};

interface DashboardViewProps {
    data: DashboardData;
    isLoading?: boolean;
}

export function DashboardView({ data, isLoading = false }: DashboardViewProps) {

    if (isLoading) {
        return <div className="p-10 text-center text-gray-500">Loading Dashboard...</div>;
        // You can replace this text with a Skeleton Loader later
    }

    return (
        <div className="space-y-6">
            {/* Welcome Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 shadow-2xl"
            >
                {/* ... (Keep your existing banner background animations here) ... */}
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="text-yellow-300" size={24} />
                        <h2 className="text-white text-2xl font-bold">Welcome Back!</h2>
                    </div>
                    <p className="text-white/90">Here's what's happening with your tours today</p>
                </div>
            </motion.div>

            {/* Stats Grid - DYNAMIC MAPPING */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.stats.map((stat, index) => {
                    const config = getStatConfig(stat.type);
                    const Icon = config.icon;

                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 overflow-hidden group"
                        >
                            {/* ... (Keep your gradient hover effect) ... */}
                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <p className="text-gray-600 text-sm">{stat.label}</p>
                                        <h4 className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</h4>
                                    </div>
                                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${config.gradient} shadow-lg text-white`}>
                                        <Icon size={20} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    {stat.trend === 'up' ? <TrendingUp size={14} className="text-green-600" /> : <TrendingDown size={14} className="text-red-600" />}
                                    <span className={stat.trend === 'up' ? "text-green-600 text-sm" : "text-red-600 text-sm"}>{stat.change}</span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Bookings Chart */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                    <h3 className="text-gray-900 mb-4 font-semibold">Monthly Bookings</h3>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.monthlyBookings}>
                                <defs>
                                    <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" stroke="#9ca3af" tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} />
                                <Tooltip />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fill="url(#colorBookings)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Revenue Chart - Similar structure to above but mapping data.revenueData */}
                {/* ... (Paste your Revenue Chart here, using data.revenueData) ... */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                    <h3 className="text-gray-900 mb-4 font-semibold">Profit</h3>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.revenueData}>
                                {/* 1. DEFINE THE PURPLE GRADIENT HERE */}
                                <defs>
                                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>

                                {/* 2. ADD THE GRID & AXIS (Make it readable) */}
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" stroke="#9ca3af" tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />

                                {/* 3. USE THE GRADIENT IN 'fill' */}
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#8b5cf6"
                                    strokeWidth={3}
                                    fill="url(#colorProfit)" /* 👈 This links to the gradient above */
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <h3 className="text-gray-900 mb-4 flex items-center gap-2 font-semibold">
                    <Calendar className="text-purple-600" size={20} />
                    Recent Bookings
                </h3>
                <div className="space-y-3">
                    {data.recentBookings.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                            <div>
                                <p className="text-gray-900 text-sm font-medium">{booking.customer}</p>
                                <p className="text-gray-500 text-xs">{booking.tour}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <p className="text-gray-900 text-sm">{booking.date}</p>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {booking.status}
                                    </span>
                                </div>
                                {/* Action Button */}
                                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-full transition-all opacity-0 group-hover:opacity-100">
                                    <MoreHorizontal size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}