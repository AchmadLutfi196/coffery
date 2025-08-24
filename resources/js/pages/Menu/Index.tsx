import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { AnimatedCard, GlowingButton, FloatingElement } from '../../components/AnimatedComponents';
import { MenuCard } from '../../components/MenuCard';
import { CategoryFilter } from '../../components/CategoryFilter';
import { FloatingCart } from '../../components/FloatingCart';
import { useCart } from '../../contexts/CartContext';
import type { MenuItem } from '../../contexts/CartContext';

interface Category {
    id: number;
    name: string;
    description: string;
    active_menu_items: MenuItem[];
}

interface Props {
    categories: Category[];
}

export default function MenuIndex({ categories }: Props) {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const { state } = useCart();

    const filteredCategories = selectedCategory === 'all' 
        ? categories 
        : categories.filter(cat => cat.id === parseInt(selectedCategory));

    // Search functionality
    const searchFilteredCategories = filteredCategories.map(category => ({
        ...category,
        active_menu_items: category.active_menu_items.filter(item =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
    })).filter(category => category.active_menu_items.length > 0);

    return (
        <>
            <Head title="Menu - Arapa Cafe" />
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
                {/* Header */}
                <motion.header 
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    className="bg-white/80 backdrop-blur-md shadow-lg border-b border-amber-100 sticky top-0 z-40"
                >
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                                Arapa Cafe
                            </Link>
                            <div className="flex items-center space-x-4">
                                <Link href="/cart">
                                    <GlowingButton
                                        size="md"
                                        className="flex items-center space-x-2"
                                    >
                                        <span>🛒</span>
                                        <span>Cart ({state.itemCount})</span>
                                        {state.total > 0 && (
                                            <span className="text-sm opacity-90">
                                                - Rp {state.total.toLocaleString('id-ID')}
                                            </span>
                                        )}
                                    </GlowingButton>
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.header>

                {/* Hero Section */}
                <section className="relative py-16 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-600/20" />
                    <div className="container mx-auto px-4 text-center relative z-10">
                        <FloatingElement>
                            <motion.h1 
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-6"
                            >
                                Our Menu
                            </motion.h1>
                        </FloatingElement>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-amber-700 mb-8 max-w-2xl mx-auto"
                        >
                            Discover our carefully crafted selection of coffee, pastries, and delicious meals
                        </motion.p>

                        {/* Search Bar */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="max-w-md mx-auto relative"
                        >
                            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-600" />
                            <input
                                type="text"
                                placeholder="Search menu items..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border border-amber-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-200 transition-all"
                            />
                        </motion.div>

                        {/* Floating Background Elements */}
                        <FloatingElement className="absolute top-10 left-10 text-6xl opacity-10">
                            ☕
                        </FloatingElement>
                        <FloatingElement className="absolute top-20 right-20 text-4xl opacity-10">
                            🥐
                        </FloatingElement>
                        <FloatingElement className="absolute bottom-10 left-1/4 text-5xl opacity-10">
                            🍰
                        </FloatingElement>
                    </div>
                </section>

                {/* Category Filter */}
                <section className="py-8 bg-white/50 backdrop-blur-sm">
                    <div className="container mx-auto px-4">
                        <CategoryFilter
                            categories={[
                                { id: 'all', name: 'All Items', count: categories.reduce((sum, cat) => sum + cat.active_menu_items.length, 0) },
                                ...categories.map(cat => ({
                                    id: cat.id.toString(),
                                    name: cat.name,
                                    count: cat.active_menu_items.length
                                }))
                            ]}
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                        />
                    </div>
                </section>

                {/* Menu Items */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <AnimatePresence mode="wait">
                            {searchFilteredCategories.length > 0 ? (
                                <motion.div
                                    key={selectedCategory + searchTerm}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-16"
                                >
                                    {searchFilteredCategories.map((category, categoryIndex) => (
                                        <div key={category.id}>
                                            <motion.div
                                                initial={{ opacity: 0, x: -50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: categoryIndex * 0.1 }}
                                                className="text-center mb-12"
                                            >
                                                <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-4">
                                                    {category.name}
                                                </h2>
                                                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                                    {category.description}
                                                </p>
                                            </motion.div>

                                            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                                {category.active_menu_items.map((item, itemIndex) => (
                                                    <MenuCard
                                                        key={item.id}
                                                        item={item}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center py-20"
                                >
                                    <div className="text-8xl mb-6 opacity-20">🔍</div>
                                    <h3 className="text-2xl font-bold text-gray-600 mb-4">
                                        No items found
                                    </h3>
                                    <p className="text-gray-500 mb-8">
                                        Try adjusting your search or category filter
                                    </p>
                                    <GlowingButton
                                        onClick={() => {
                                            setSearchTerm('');
                                            setSelectedCategory('all');
                                        }}
                                        size="lg"
                                    >
                                        Clear Filters
                                    </GlowingButton>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </section>

                {/* Floating Cart */}
                <FloatingCart />

                {/* Footer */}
                <footer className="bg-gradient-to-r from-amber-800 to-orange-900 text-white py-8">
                    <div className="container mx-auto px-4 text-center">
                        <p className="mb-4">© 2024 Arapa Cafe. All rights reserved.</p>
                        <div className="space-x-4">
                            <Link href="/" className="hover:text-amber-300 transition-colors">
                                Home
                            </Link>
                            <Link href="/login" className="hover:text-amber-300 transition-colors">
                                Admin
                            </Link>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
