import { Head, Link } from '@inertiajs/react';

interface Stats {
    total_orders: number;
    pending_orders: number;
    total_revenue: number;
    menu_items: number;
    categories: number;
}

interface OrderItem {
    id: number;
    menu_item: {
        name: string;
    };
    quantity: number;
    total: number;
}

interface Order {
    id: number;
    order_number: string;
    customer_name: string;
    status: string;
    total: number;
    created_at: string;
    order_items: OrderItem[];
}

interface MenuItem {
    id: number;
    name: string;
    order_items_count: number;
}

interface Props {
    stats: Stats;
    recentOrders: Order[];
    popularItems: MenuItem[];
}

export default function AdminDashboard({ stats, recentOrders, popularItems }: Props) {
    const getStatusColor = (status: string) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            confirmed: 'bg-blue-100 text-blue-800',
            preparing: 'bg-orange-100 text-orange-800',
            ready: 'bg-green-100 text-green-800',
            completed: 'bg-gray-100 text-gray-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
    };

    return (
        <>
            <Head title="Admin Dashboard - Arapa Cafe" />
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <header className="bg-white shadow-sm">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-amber-600">
                                Arapa Cafe - Admin
                            </h1>
                            <div className="flex items-center space-x-4">
                                <Link href="/" className="text-amber-600 hover:text-amber-700">
                                    View Site
                                </Link>
                                <Link 
                                    href="/logout" 
                                    method="post" 
                                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                                >
                                    Logout
                                </Link>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-4 py-8">
                    {/* Navigation */}
                    <nav className="mb-8">
                        <div className="flex space-x-4">
                            <Link 
                                href="/admin/dashboard"
                                className="bg-amber-600 text-white px-4 py-2 rounded-lg"
                            >
                                Dashboard
                            </Link>
                            <Link 
                                href="/admin/orders"
                                className="bg-white text-amber-600 border border-amber-600 px-4 py-2 rounded-lg hover:bg-amber-50"
                            >
                                Orders
                            </Link>
                            <Link 
                                href="/admin/categories"
                                className="bg-white text-amber-600 border border-amber-600 px-4 py-2 rounded-lg hover:bg-amber-50"
                            >
                                Categories
                            </Link>
                            <Link 
                                href="/admin/menu-items"
                                className="bg-white text-amber-600 border border-amber-600 px-4 py-2 rounded-lg hover:bg-amber-50"
                            >
                                Menu Items
                            </Link>
                        </div>
                    </nav>

                    {/* Stats Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">📋</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-600">Total Orders</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.total_orders}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">⏳</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-600">Pending</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.pending_orders}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">💰</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-600">Revenue</p>
                                    <p className="text-xl font-bold text-gray-900">
                                        Rp {stats.total_revenue.toLocaleString('id-ID')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">🍽️</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-600">Menu Items</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.menu_items}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">📂</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-600">Categories</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.categories}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Recent Orders */}
                        <div className="bg-white rounded-lg shadow-md">
                            <div className="p-6 border-b">
                                <h2 className="text-xl font-semibold">Recent Orders</h2>
                            </div>
                            <div className="p-6">
                                {recentOrders.length === 0 ? (
                                    <p className="text-gray-500">No orders yet</p>
                                ) : (
                                    <div className="space-y-4">
                                        {recentOrders.map(order => (
                                            <div key={order.id} className="border rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="font-semibold">{order.order_number}</span>
                                                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 mb-1">
                                                    Customer: {order.customer_name}
                                                </p>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    Total: Rp {order.total.toLocaleString('id-ID')}
                                                </p>
                                                <div className="text-xs text-gray-500">
                                                    Items: {order.order_items.map(item => 
                                                        `${item.quantity}x ${item.menu_item.name}`
                                                    ).join(', ')}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Popular Items */}
                        <div className="bg-white rounded-lg shadow-md">
                            <div className="p-6 border-b">
                                <h2 className="text-xl font-semibold">Popular Items</h2>
                            </div>
                            <div className="p-6">
                                {popularItems.length === 0 ? (
                                    <p className="text-gray-500">No orders yet</p>
                                ) : (
                                    <div className="space-y-4">
                                        {popularItems.map((item, index) => (
                                            <div key={item.id} className="flex items-center justify-between">
                                                <div className="flex items-center">
                                                    <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                                        {index + 1}
                                                    </span>
                                                    <span className="font-medium">{item.name}</span>
                                                </div>
                                                <span className="text-sm text-gray-600">
                                                    {item.order_items_count} orders
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
