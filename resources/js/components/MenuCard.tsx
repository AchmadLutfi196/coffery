import { motion } from 'framer-motion';
import { useState } from 'react';
import { StarIcon, ClockIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/solid';
import { GlowingButton } from './AnimatedComponents';
import { useCart } from '../contexts/CartContext';
import type { MenuItem } from '../contexts/CartContext';

interface MenuCardProps {
    item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const { addItem, removeItem, updateQuantity, getItemQuantity } = useCart();
    const quantity = getItemQuantity(item.id);

    const handleAdd = () => {
        if (quantity > 0) {
            updateQuantity(item.id, quantity + 1);
        } else {
            addItem(item, 1);
        }
    };

    const handleRemove = () => {
        if (quantity > 1) {
            updateQuantity(item.id, quantity - 1);
        } else {
            removeItem(item.id);
        }
    };

    // Add preparation_time and is_available to the item interface logic
    const preparation_time = 15; // Default value since it's not in our MenuItem interface
    const is_available = true; // Default value since it's not in our MenuItem interface

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300"
        >
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-amber-50 to-orange-100">
                {item.image ? (
                    <motion.img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <motion.div
                            animate={{ rotate: isHovered ? 360 : 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-6xl"
                        >
                            🍽️
                        </motion.div>
                    </div>
                )}
                
                {/* Overlay */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    className="absolute inset-0 bg-black/20 flex items-center justify-center"
                >
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                        <ClockIcon className="w-6 h-6 text-amber-600" />
                    </div>
                </motion.div>

                {/* Availability Badge */}
                {!is_available && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Unavailable
                    </div>
                )}

                {/* Popular Badge */}
                <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute top-3 left-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1"
                >
                    <StarIcon className="w-3 h-3" />
                    <span>Popular</span>
                </motion.div>

                {/* Quantity Badge */}
                {quantity > 0 && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-lg"
                    >
                        {quantity}
                    </motion.div>
                )}
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Header */}
                <div className="mb-3">
                    <motion.h3
                        className="text-xl font-bold text-gray-900 mb-2"
                        whileHover={{ color: '#d97706' }}
                    >
                        {item.name}
                    </motion.h3>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                        {item.description}
                    </p>
                </div>

                {/* Details */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <ClockIcon className="w-4 h-4" />
                        <span>~{preparation_time} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <StarIcon
                                key={i}
                                className={`w-3 h-3 ${
                                    i < 4 ? 'text-amber-400' : 'text-gray-300'
                                }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                    <motion.div
                        className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent"
                        whileHover={{ scale: 1.05 }}
                    >
                        Rp {item.price.toLocaleString('id-ID')}
                    </motion.div>
                </div>

                {/* Actions */}
                {is_available ? (
                    <div className="flex items-center justify-between">
                        {quantity > 0 ? (
                            <div className="flex items-center space-x-3">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={handleRemove}
                                    className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                                >
                                    <MinusIcon className="w-4 h-4 text-gray-600" />
                                </motion.button>
                                
                                <motion.span
                                    key={quantity}
                                    initial={{ scale: 1.2 }}
                                    animate={{ scale: 1 }}
                                    className="text-xl font-bold text-amber-600 min-w-[2rem] text-center"
                                >
                                    {quantity}
                                </motion.span>
                                
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={handleAdd}
                                    className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center transition-colors"
                                >
                                    <PlusIcon className="w-4 h-4 text-white" />
                                </motion.button>
                            </div>
                        ) : (
                            <GlowingButton
                                onClick={handleAdd}
                                size="md"
                                className="flex items-center space-x-2"
                            >
                                <PlusIcon className="w-4 h-4" />
                                <span>Add to Cart</span>
                            </GlowingButton>
                        )}

                        {quantity > 0 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-right"
                            >
                                <div className="text-sm text-gray-500">Total</div>
                                <div className="font-bold text-amber-600">
                                    Rp {(item.price * quantity).toLocaleString('id-ID')}
                                </div>
                            </motion.div>
                        )}
                    </div>
                ) : (
                    <GlowingButton
                        disabled
                        variant="secondary"
                        className="w-full opacity-50 cursor-not-allowed"
                    >
                        Unavailable
                    </GlowingButton>
                )}
            </div>

            {/* Bottom Glow Effect */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                className="h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 origin-left"
            />
        </motion.div>
    );
}
