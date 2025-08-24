import { Head, Link, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../contexts/CartContext';
import { PlusIcon, MinusIcon, TrashIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { AnimatedCard, GlowingButton } from '../../components/AnimatedComponents';

interface OrderFormData {
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    order_type: string;
    address: string;
    items: {
        menu_item_id: number;
        quantity: number;
        notes: string | null;
    }[];
    notes: string;
}

export default function Cart() {
    const { state, updateQuantity, removeItem, clearCart } = useCart();
    const { data, setData, post, processing, errors } = useForm<OrderFormData>({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        order_type: 'dine_in',
        address: '',
        items: [],
        notes: '',
    });

    const getTax = () => {
        return Math.round(state.total * 0.1);
    };

    const getDeliveryFee = () => {
        return data.order_type === 'delivery' ? 10000 : 0;
    };

    const getFinalTotal = () => {
        return state.total + getTax() + getDeliveryFee();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const orderItems = state.items.map(item => ({
            menu_item_id: item.menuItem.id,
            quantity: item.quantity,
            notes: item.notes || null,
        }));

        setData('items', orderItems);
        
        post('/orders', {
            onSuccess: () => {
                clearCart();
            }
        });
    };

    return (
        <>
            <Head title="Cart - Arapa Cafe" />
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
                {/* Header */}
                <motion.header 
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    className="bg-white/80 backdrop-blur-md shadow-lg border-b border-amber-100 sticky top-0 z-40"
                >
                    <div className="container mx-auto px-4 py-6">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                                Arapa Cafe
                            </Link>
                            <div className="flex items-center space-x-4">
                                <Link 
                                    href="/menu" 
                                    className="text-amber-600 hover:text-amber-700 transition-colors flex items-center space-x-2"
                                >
                                    <span>←</span>
                                    <span>Continue Shopping</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.header>

                <div className="container mx-auto px-4 py-8">
                    {/* Page Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-4">
                            Your Cart
                        </h1>
                        <p className="text-xl text-gray-600">
                            Review your order and proceed to checkout
                        </p>
                    </motion.div>

                    {state.items.length === 0 ? (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20"
                        >
                            <div className="mb-8">
                                <ShoppingBagIcon className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                                <h2 className="text-3xl font-bold text-gray-700 mb-4">Your cart is empty</h2>
                                <p className="text-xl text-gray-500 mb-8">
                                    Looks like you haven't added anything to your cart yet
                                </p>
                                <GlowingButton
                                    onClick={() => window.location.href = '/menu'}
                                    size="lg"
                                    className="shadow-2xl"
                                >
                                    <span className="mr-2">🍽️</span>
                                    Explore Our Menu
                                </GlowingButton>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Cart Items */}
                            <div className="lg:col-span-2">
                                <AnimatedCard delay={0.2}>
                                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
                                        <div className="flex items-center justify-between mb-6">
                                            <h2 className="text-2xl font-bold text-amber-900">Order Items</h2>
                                            <div className="text-sm text-gray-600 bg-amber-100 px-3 py-1 rounded-full">
                                                {state.itemCount} items
                                            </div>
                                        </div>
                                        
                                        <AnimatePresence>
                                            {state.items.map((item, index) => (
                                                <motion.div
                                                    key={`${item.menuItem.id}-${index}`}
                                                    layout
                                                    initial={{ opacity: 0, x: -50 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: 50 }}
                                                    transition={{ delay: index * 0.1 }}
                                                    className="flex items-center space-x-6 py-6 border-b border-amber-100 last:border-b-0 group"
                                                >
                                                    {/* Item Image */}
                                                    <motion.div 
                                                        whileHover={{ scale: 1.05 }}
                                                        className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden"
                                                    >
                                                        {item.menuItem.image ? (
                                                            <img 
                                                                src={item.menuItem.image} 
                                                                alt={item.menuItem.name}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <span className="text-3xl">🍽️</span>
                                                        )}
                                                    </motion.div>
                                                    
                                                    {/* Item Details */}
                                                    <div className="flex-1">
                                                        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-amber-700 transition-colors">
                                                            {item.menuItem.name}
                                                        </h3>
                                                        <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                                                            {item.menuItem.description}
                                                        </p>
                                                        <div className="flex items-center space-x-4">
                                                            <span className="text-lg font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                                                                Rp {item.menuItem.price.toLocaleString('id-ID')}
                                                            </span>
                                                            <span className="text-sm text-gray-500">
                                                                each
                                                            </span>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center space-x-3 bg-amber-50 rounded-2xl p-2">
                                                        <motion.button
                                                            whileHover={{ scale: 1.1 }}
                                                            whileTap={{ scale: 0.9 }}
                                                            onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                                                            className="w-10 h-10 bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white rounded-xl flex items-center justify-center shadow-md transition-all"
                                                        >
                                                            <MinusIcon className="w-5 h-5" />
                                                        </motion.button>
                                                        
                                                        <motion.span
                                                            key={item.quantity}
                                                            initial={{ scale: 1.2 }}
                                                            animate={{ scale: 1 }}
                                                            className="text-xl font-bold text-amber-900 w-12 text-center"
                                                        >
                                                            {item.quantity}
                                                        </motion.span>
                                                        
                                                        <motion.button
                                                            whileHover={{ scale: 1.1 }}
                                                            whileTap={{ scale: 0.9 }}
                                                            onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                                                            className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white rounded-xl flex items-center justify-center shadow-md transition-all"
                                                        >
                                                            <PlusIcon className="w-5 h-5" />
                                                        </motion.button>
                                                    </div>

                                                    {/* Item Total */}
                                                    <div className="text-right">
                                                        <div className="text-sm text-gray-500 mb-1">Total</div>
                                                        <div className="text-xl font-bold text-amber-700">
                                                            Rp {(item.menuItem.price * item.quantity).toLocaleString('id-ID')}
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Remove Button */}
                                                    <motion.button
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        onClick={() => removeItem(item.menuItem.id)}
                                                        className="w-10 h-10 bg-gray-100 hover:bg-red-100 text-gray-500 hover:text-red-500 rounded-xl flex items-center justify-center transition-all"
                                                    >
                                                        <TrashIcon className="w-5 h-5" />
                                                    </motion.button>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </div>
                                </AnimatedCard>
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="sticky top-32"
                                >
                                    <AnimatedCard delay={0.4}>
                                        <div className="bg-gradient-to-br from-amber-50 to-orange-50 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-amber-100">
                                            <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
                                                <ShoppingBagIcon className="w-6 h-6 mr-3" />
                                                Order Summary
                                            </h3>
                                            
                                            <div className="space-y-4 mb-6">
                                                <div className="flex justify-between text-gray-700">
                                                    <span className="font-medium">Items ({state.itemCount})</span>
                                                    <span className="font-semibold">
                                                        Rp {state.total.toLocaleString('id-ID')}
                                                    </span>
                                                </div>
                                                
                                                <div className="flex justify-between text-gray-700">
                                                    <span className="font-medium">Delivery Fee</span>
                                                    <span className="font-semibold text-green-600">FREE</span>
                                                </div>
                                                
                                                <div className="border-t border-amber-200 pt-4">
                                                    <div className="flex justify-between text-xl font-bold text-amber-900">
                                                        <span>Total</span>
                                                        <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                                                            Rp {state.total.toLocaleString('id-ID')}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <motion.div
                                                whileHover={{ y: -2 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <GlowingButton
                                                    onClick={() => window.location.href = '/checkout'}
                                                    disabled={state.items.length === 0}
                                                    size="lg"
                                                    className="w-full shadow-2xl"
                                                >
                                                    <span className="mr-2">🛒</span>
                                                    Proceed to Checkout
                                                </GlowingButton>
                                            </motion.div>

                                            <div className="mt-6 text-center">
                                                <p className="text-sm text-gray-600 flex items-center justify-center">
                                                    <span className="mr-2">🔒</span>
                                                    Secure checkout with Midtrans
                                                </p>
                                            </div>
                                        </div>
                                    </AnimatedCard>

                                    {/* Promotional Section */}
                                    <AnimatedCard delay={0.6}>
                                        <motion.div 
                                            className="mt-6 bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl p-6 text-white shadow-xl"
                                            whileHover={{ scale: 1.02 }}
                                        >
                                            <div className="flex items-center mb-3">
                                                <span className="text-2xl mr-3">🎉</span>
                                                <h4 className="font-bold text-lg">Special Offer!</h4>
                                            </div>
                                            <p className="text-sm opacity-90 mb-4">
                                                Order above Rp 100,000 and get a free dessert!
                                            </p>
                                            {state.total >= 100000 ? (
                                                <div className="bg-white/20 rounded-lg p-3 text-center">
                                                    <span className="font-bold">🍰 Free dessert unlocked!</span>
                                                </div>
                                            ) : (
                                                <div className="bg-white/20 rounded-lg p-3 text-center">
                                                    <span className="text-sm">
                                                        Add Rp {(100000 - state.total).toLocaleString('id-ID')} more to unlock
                                                    </span>
                                                </div>
                                            )}
                                        </motion.div>
                                    </AnimatedCard>
                                </motion.div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
