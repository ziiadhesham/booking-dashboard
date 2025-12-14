// src/types/dashboard.ts

export interface StatItem {
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down'; // To decide green or red arrow
    type: 'bookings' | 'active' | 'customers' | 'revenue'; // To decide which Icon/Color to use
}

export interface ChartData {
    name: string; // "Jan", "Feb"
    value: number; // The actual number
}

export interface BookingItem {
    id: string | number;
    customer: string;
    tour: string;
    date: string;
    status: 'confirmed' | 'pending' | 'cancelled';
}

export interface PopularTourItem {
    name: string;
    bookings: number;
    rating: number;
}

// The full data structure required by the dashboard
export interface DashboardData {
    stats: StatItem[];
    monthlyBookings: ChartData[];
    revenueData: ChartData[];
    recentBookings: BookingItem[];
    popularTours: PopularTourItem[];
}