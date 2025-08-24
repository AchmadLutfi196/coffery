import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AnimatedCard, GlowingButton, FloatingElement } from '../components/AnimatedComponents';

export default function Welcome() {
    return (
        <>
            <Head title="Arapa Cafe - Welcome" />
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-hidden">
                {/* Header */}
                <motion.header 
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    className="relative overflow-hidden bg-white/80 backdrop-blur-md shadow-lg border-b border-amber-100"
                >
                    <div className="container mx-auto px-4 py-8">
                        <div className="text-center relative z-10">
                            <motion.h1 
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                                className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent mb-4"
                            >
                                Arapa Cafe
                            </motion.h1>
                            <motion.p 
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-2xl text-amber-700 mb-8 font-medium"
                            >
                                Where great coffee meets exceptional taste
                            </motion.p>
                            <motion.div 
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="space-x-6"
                            >
                                <GlowingButton
                                    onClick={() => window.location.href = '/menu'}
                                    size="lg"
                                    className="shadow-2xl shadow-amber-500/25"
                                >
                                    <span className="mr-2">🍽️</span>
                                    View Menu
                                </GlowingButton>
                                <GlowingButton
                                    onClick={() => window.location.href = '/cart'}
                                    variant="secondary"
                                    size="lg"
                                    className="shadow-xl"
                                >
                                    <span className="mr-2">🛒</span>
                                    Order Now
                                </GlowingButton>
                            </motion.div>
                        </div>
                    </div>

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
                    <FloatingElement className="absolute bottom-20 right-1/3 text-3xl opacity-10">
                        🍵
                    </FloatingElement>
                </motion.header>

                {/* Features */}
                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-4">
                                Why Choose Arapa Cafe?
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Experience the perfect blend of quality, taste, and convenience
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <AnimatedCard delay={0.2}>
                                <motion.div 
                                    whileHover={{ scale: 1.05 }}
                                    className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 relative overflow-hidden"
                                >
                                    {/* Background Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50 opacity-50" />
                                    
                                    <motion.div 
                                        whileHover={{ rotate: 360, scale: 1.2 }}
                                        transition={{ duration: 0.6 }}
                                        className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10"
                                    >
                                        <span className="text-3xl">☕</span>
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-amber-900 mb-4 relative z-10">
                                        Premium Coffee
                                    </h3>
                                    <p className="text-gray-600 relative z-10 leading-relaxed">
                                        Freshly roasted beans from the finest coffee regions, 
                                        expertly crafted by our skilled baristas for the perfect cup every time.
                                    </p>
                                </motion.div>
                            </AnimatedCard>

                            <AnimatedCard delay={0.4}>
                                <motion.div 
                                    whileHover={{ scale: 1.05 }}
                                    className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-50 opacity-50" />
                                    
                                    <motion.div 
                                        whileHover={{ rotate: 360, scale: 1.2 }}
                                        transition={{ duration: 0.6 }}
                                        className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10"
                                    >
                                        <span className="text-3xl">🥐</span>
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-amber-900 mb-4 relative z-10">
                                        Fresh Pastries
                                    </h3>
                                    <p className="text-gray-600 relative z-10 leading-relaxed">
                                        Daily baked pastries and desserts made with love and the finest ingredients. 
                                        From croissants to cakes, every bite is a delightful experience.
                                    </p>
                                </motion.div>
                            </AnimatedCard>

                            <AnimatedCard delay={0.6}>
                                <motion.div 
                                    whileHover={{ scale: 1.05 }}
                                    className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 opacity-50" />
                                    
                                    <motion.div 
                                        whileHover={{ rotate: 360, scale: 1.2 }}
                                        transition={{ duration: 0.6 }}
                                        className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10"
                                    >
                                        <span className="text-3xl">💳</span>
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-amber-900 mb-4 relative z-10">
                                        Easy Payment
                                    </h3>
                                    <p className="text-gray-600 relative z-10 leading-relaxed">
                                        Multiple secure payment options including cards, bank transfers, and cash. 
                                        Quick and convenient ordering for your perfect cafe experience.
                                    </p>
                                </motion.div>
                            </AnimatedCard>
                        </div>
                    </div>
                </section>

                {/* About */}
                <section className="py-20 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-100 to-orange-100 opacity-30" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <AnimatedCard delay={0.2}>
                                <motion.h2 
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-8"
                                >
                                    About Arapa Cafe
                                </motion.h2>
                                <motion.p 
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-xl text-gray-700 mb-8 leading-relaxed"
                                >
                                    Welcome to Arapa Cafe, where we serve the finest coffee and delicious food 
                                    in a warm, welcoming atmosphere. Our expert baristas craft each cup with 
                                    passion, and our chefs prepare fresh, quality meals daily. Experience the 
                                    perfect blend of tradition and innovation in every visit.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <GlowingButton
                                        onClick={() => window.location.href = '/menu'}
                                        size="lg"
                                        className="shadow-2xl shadow-amber-500/25"
                                    >
                                        <span className="mr-2">🌟</span>
                                        Explore Our Menu
                                    </GlowingButton>
                                </motion.div>
                            </AnimatedCard>
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { number: '1000+', label: 'Happy Customers', icon: '😊' },
                                { number: '50+', label: 'Menu Items', icon: '🍽️' },
                                { number: '5', label: 'Years Experience', icon: '⭐' },
                                { number: '24/7', label: 'Online Ordering', icon: '🕒' },
                            ].map((stat, index) => (
                                <AnimatedCard key={index} delay={index * 0.1}>
                                    <motion.div 
                                        whileHover={{ scale: 1.1 }}
                                        className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-xl shadow-lg"
                                    >
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                                            className="text-4xl mb-2"
                                        >
                                            {stat.icon}
                                        </motion.div>
                                        <div className="text-3xl font-bold text-amber-600 mb-1">
                                            {stat.number}
                                        </div>
                                        <div className="text-gray-600 font-medium">
                                            {stat.label}
                                        </div>
                                    </motion.div>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <motion.footer 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="bg-gradient-to-r from-amber-800 to-orange-900 text-white py-12 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="container mx-auto px-4 text-center relative z-10">
                        <motion.p 
                            initial={{ y: 20 }}
                            animate={{ y: 0 }}
                            className="mb-6 text-lg"
                        >
                            © 2024 Arapa Cafe. All rights reserved.
                        </motion.p>
                        <motion.div 
                            initial={{ y: 20 }}
                            animate={{ y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-x-6"
                        >
                            <Link 
                                href="/login" 
                                className="hover:text-amber-300 transition-colors text-lg font-medium"
                            >
                                Admin Login
                            </Link>
                        </motion.div>
                    </div>
                </motion.footer>
            </div>
        </>
    );
}
