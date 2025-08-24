import { Head, Link } from '@inertiajs/react';

interface OrderItem {
    id: number;
    menu_item: {
        name: string;
        price: number;
    };
    quantity: number;
    total: number;
}

interface Order {
    id: number;
    order_number: string;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    order_type: string;
    address: string;
    status: string;
    subtotal: number;
    tax: number;
    delivery_fee: number;
    total: number;
    payment_status: string;
    payment_method: string;
    notes: string;
    estimated_ready_at: string;
    order_items: OrderItem[];
}

interface Props {
    order: Order;
}

export default function PaymentSuccess({ order }: Props) {
    return (
        <>
            <Head title={`Order Confirmed - ${order.order_number}`} />
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <header className="bg-white shadow-sm">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="text-2xl font-bold text-amber-600">
                                Arapa Cafe
                            </Link>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-4 py-8">
                    <div className="max-w-2xl mx-auto">
                        {/* Success Message */}
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                    <span className="text-2xl">✅</span>
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-green-800 mb-1">Order Confirmed!</h1>
                                    <p className="text-green-600">Your order has been successfully placed and payment confirmed.</p>
                                </div>
                            </div>
                        </div>

                        {/* Order Details */}
                        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                            <h2 className="text-xl font-bold text-amber-900 mb-4">Order Details</h2>
                            
                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <h3 className="font-semibold mb-2">Order Information</h3>
                                    <div className="space-y-1 text-sm">
                                        <p><strong>Order Number:</strong> {order.order_number}</p>
                                        <p><strong>Status:</strong> 
                                            <span className="ml-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                                {order.status}
                                            </span>
                                        </p>
                                        <p><strong>Payment:</strong> 
                                            <span className="ml-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                                                {order.payment_status}
                                            </span>
                                        </p>
                                        <p><strong>Payment Method:</strong> {order.payment_method}</p>
                                        <p><strong>Estimated Ready:</strong> {new Date(order.estimated_ready_at).toLocaleString()}</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold mb-2">Customer Information</h3>
                                    <div className="space-y-1 text-sm">
                                        <p><strong>Name:</strong> {order.customer_name}</p>
                                        {order.customer_email && (
                                            <p><strong>Email:</strong> {order.customer_email}</p>
                                        )}
                                        {order.customer_phone && (
                                            <p><strong>Phone:</strong> {order.customer_phone}</p>
                                        )}
                                        <p><strong>Type:</strong> {order.order_type.replace('_', ' ').toUpperCase()}</p>
                                        {order.address && (
                                            <p><strong>Address:</strong> {order.address}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="mb-6">
                                <h3 className="font-semibold mb-3">Order Items</h3>
                                <div className="space-y-2">
                                    {order.order_items.map(item => (
                                        <div key={item.id} className="flex justify-between items-center py-2 border-b last:border-b-0">
                                            <div>
                                                <span className="font-medium">{item.menu_item.name}</span>
                                                <span className="text-gray-600 ml-2">x{item.quantity}</span>
                                            </div>
                                            <span className="font-semibold">Rp {item.total.toLocaleString('id-ID')}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Total */}
                            <div className="border-t pt-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>Rp {order.subtotal.toLocaleString('id-ID')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Tax</span>
                                        <span>Rp {order.tax.toLocaleString('id-ID')}</span>
                                    </div>
                                    {order.delivery_fee > 0 && (
                                        <div className="flex justify-between">
                                            <span>Delivery Fee</span>
                                            <span>Rp {order.delivery_fee.toLocaleString('id-ID')}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                                        <span>Total Paid</span>
                                        <span>Rp {order.total.toLocaleString('id-ID')}</span>
                                    </div>
                                </div>
                            </div>

                            {order.notes && (
                                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm"><strong>Notes:</strong> {order.notes}</p>
                                </div>
                            )}
                        </div>

                        {/* Next Steps */}
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-6">
                            <h3 className="font-semibold text-amber-900 mb-2">What's Next?</h3>
                            <div className="text-sm text-amber-800 space-y-1">
                                {order.order_type === 'dine_in' && (
                                    <p>• Please come to our cafe and show this order number: <strong>{order.order_number}</strong></p>
                                )}
                                {order.order_type === 'takeaway' && (
                                    <p>• Your order will be ready for pickup at approximately {new Date(order.estimated_ready_at).toLocaleTimeString()}</p>
                                )}
                                {order.order_type === 'delivery' && (
                                    <p>• We will deliver your order to the address provided within the estimated time</p>
                                )}
                                <p>• You will receive updates about your order status</p>
                                <p>• Keep this order number for reference: <strong>{order.order_number}</strong></p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="text-center space-y-4">
                            <div className="space-x-4">
                                <Link 
                                    href="/menu"
                                    className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold"
                                >
                                    Order Again
                                </Link>
                                <Link 
                                    href="/"
                                    className="bg-white hover:bg-gray-50 text-amber-600 px-6 py-3 rounded-lg font-semibold border border-amber-600"
                                >
                                    Back to Home
                                </Link>
                            </div>
                            
                            <div className="text-sm text-gray-600">
                                <p>Need help? Contact us at <strong>+62-XXX-XXXX-XXXX</strong></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
