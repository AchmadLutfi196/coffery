import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@inertiajs/react';
import { ShoppingCartIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';
import { useCart } from '../contexts/CartContext';

export function FloatingCart() {
    const { state } = useCart();
    const { itemCount, total } = state;
    
    return (
        <AnimatePresence>
            {itemCount > 0 && (
                <motion.div
                    initial={{ opacity: 0, scale: 0, y: 100 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0, y: 100 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="fixed bottom-6 right-6 z-50"
                >
                    <Link href="/cart">
                        <div className="relative">
                            {/* Main Button */}
                            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-4 rounded-2xl shadow-2xl border border-amber-400/20 backdrop-blur-sm">
                                <div className="flex items-center space-x-3">
                                    <div className="relative">
                                        <ShoppingCartIcon className="w-6 h-6" />
                                        {/* Cart Badge */}
                                        <motion.div
                                            key={itemCount}
                                            initial={{ scale: 1.5 }}
                                            animate={{ scale: 1 }}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                                        >
                                            {itemCount}
                                        </motion.div>
                                    </div>
                                    
                                    <div className="text-left">
                                        <div className="text-sm font-semibold">
                                            {itemCount} item{itemCount !== 1 ? 's' : ''}
                                        </div>
                                        <div className="text-lg font-bold flex items-center">
                                            <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                                            Rp {Number(total || 0).toLocaleString('id-ID')}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Pulsing Ring Effect */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="absolute inset-0 rounded-2xl bg-amber-400 -z-10"
                            />

                            {/* Glowing Effect */}
                            <motion.div
                                animate={{
                                    boxShadow: [
                                        '0 0 20px rgba(245, 158, 11, 0.3)',
                                        '0 0 40px rgba(245, 158, 11, 0.5)',
                                        '0 0 20px rgba(245, 158, 11, 0.3)',
                                    ],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="absolute inset-0 rounded-2xl -z-20"
                            />

                            {/* Floating Particles */}
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={`particle-${i}`}
                                    animate={{
                                        y: [-20, -40, -20],
                                        x: [0, Math.sin(i) * 10, 0],
                                        opacity: [0, 1, 0],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: i * 0.5,
                                        ease: "easeInOut"
                                    }}
                                    className={`absolute w-2 h-2 bg-amber-300 rounded-full -top-8 ${
                                        i === 0 ? 'left-4' : i === 1 ? 'left-1/2' : 'right-4'
                                    }`}
                                />
                            ))}
                        </div>
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
