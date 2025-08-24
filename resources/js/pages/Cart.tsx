import { Head, Link } from '@inertiajs/react';
import { useCart } from '../contexts/CartContext';

export default function Cart() {
    const { state } = useCart();

    return (
        <>
            <Head title="Cart - Arapa Cafe" />
            <div className="min-h-screen bg-gray-50">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-3xl font-bold text-amber-900 mb-8">Your Cart</h1>
                    {state.items.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
                            <Link 
                                href="/menu"
                                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg"
                            >
                                Browse Menu
                            </Link>
                        </div>
                    ) : (
                        <div>
                            <p>Cart has {state.itemCount} items</p>
                            <p>Total: Rp {state.total.toLocaleString('id-ID')}</p>
                            <Link 
                                href="/order/cart"
                                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg inline-block mt-4"
                            >
                                Proceed to Checkout
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
