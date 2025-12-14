import { DashboardView } from '@/components/DashboardView'; // Ensure you have the component saved from the previous step
import { DashboardData } from '@/types/dashboard'; // Ensure types are saved

// ------------------------------------------------------------------
// 1. THE MOCK BACKEND (This replaces your Database for now)
// ------------------------------------------------------------------
async function getMockData(): Promise<DashboardData> {
  // Simulate a slight network delay (makes the app feel "real" with loading states)
  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    stats: [
      {
        label: 'Total Bookings',
        value: '1,234',
        change: '+12.5%',
        trend: 'up',
        type: 'bookings'
      },
      {
        label: 'Active Tours',
        value: '48',
        change: '+4 this week',
        trend: 'up',
        type: 'active'
      },
      {
        label: 'Total Customers',
        value: '892',
        change: '+23.1%',
        trend: 'up',
        type: 'customers'
      },
      {
        label: 'Revenue',
        value: '$48,294',
        change: '-2.4%',
        trend: 'down',
        type: 'revenue'
      },
    ],
    monthlyBookings: [
      { name: 'Jan', value: 65 },
      { name: 'Feb', value: 78 },
      { name: 'Mar', value: 90 },
      { name: 'Apr', value: 110 },
      { name: 'May', value: 135 },
      { name: 'Jun', value: 150 },
      { name: 'Jul', value: 142 },
    ],
    revenueData: [
      { name: 'Jan', value: 4200 },
      { name: 'Feb', value: 5100 },
      { name: 'Mar', value: 6300 },
      { name: 'Apr', value: 7800 },
      { name: 'May', value: 9200 },
      { name: 'Jun', value: 10500 },
      { name: 'Jul', value: 9800 },
    ],
    popularTours: [
      { name: 'Paris City Explorer', bookings: 156, rating: 4.9 },
      { name: 'Tokyo Adventure', bookings: 142, rating: 4.8 },
      { name: 'Rome Historical Walk', bookings: 128, rating: 4.7 },
      { name: 'Bali Beach Paradise', bookings: 115, rating: 4.9 },
      { name: 'New York Highlights', bookings: 98, rating: 4.6 },
    ],
    recentBookings: [
      {
        id: "BK-001",
        customer: "Sarah Johnson",
        tour: "Paris City Explorer",
        date: "2025-12-11",
        status: "confirmed"
      },
      {
        id: "BK-002",
        customer: "Michael Chen",
        tour: "Tokyo Adventure",
        date: "2025-12-10",
        status: "pending"
      },
      {
        id: "BK-003",
        customer: "Emma Wilson",
        tour: "Rome Historical Walk",
        date: "2025-12-09",
        status: "cancelled"
      },
      {
        id: "BK-004",
        customer: "James Brown",
        tour: "Bali Beach Paradise",
        date: "2025-12-09",
        status: "confirmed"
      },
      {
        id: "BK-005",
        customer: "Lucas Miller",
        tour: "Grand Canyon Heli-Tour",
        date: "2025-12-08",
        status: "pending"
      },
    ]
  };
}

// ------------------------------------------------------------------
// 2. THE PAGE COMPONENT (Server Component)
// ------------------------------------------------------------------
export default async function DashboardPage() {
  // Fetch data on the server
  const data = await getMockData();

  // Pass data to the Client Component
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Overview of your booking performance</p>
        </div>
      </div>

      {/* The Visual Dashboard */}
      <DashboardView data={data} />
    </div>
  );
}