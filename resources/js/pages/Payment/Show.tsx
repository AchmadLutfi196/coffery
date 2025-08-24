import { Head, Link, useForm } from '@inertiajs/react';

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
    notes: string;
    order_items: OrderItem[];
}

interface Props {
    order: Order;
    paymentToken?: string;
}

export default function PaymentShow({ order, paymentToken }: Props) {
    const { data, setData, post, processing } = useForm({
        payment_method: 'card',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/payment/${order.id}`);
    };

    return (
        <>
            <Head title={`Payment - Order ${order.order_number}`} />
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <header className="bg-white shadow-sm">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="text-2xl font-bold text-amber-600">
                                Arapa Cafe
                            </Link>
                            <span className="text-gray-600">Order: {order.order_number}</span>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-4 py-8">
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                            <h1 className="text-2xl font-bold text-amber-900 mb-6">Payment</h1>
                            
                            {/* Order Summary */}
                            <div className="mb-6">
                                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                                <div className="space-y-2">
                                    {order.order_items.map(item => (
                                        <div key={item.id} className="flex justify-between">
                                            <span>{item.quantity}x {item.menu_item.name}</span>
                                            <span>Rp {item.total.toLocaleString('id-ID')}</span>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="border-t mt-4 pt-4 space-y-2">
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
                                        <span>Total</span>
                                        <span>Rp {order.total.toLocaleString('id-ID')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Details */}
                            <div className="mb-6">
                                <h2 className="text-lg font-semibold mb-4">Customer Details</h2>
                                <div className="space-y-2 text-sm">
                                    <p><strong>Name:</strong> {order.customer_name}</p>
                                    {order.customer_email && (
                                        <p><strong>Email:</strong> {order.customer_email}</p>
                                    )}
                                    {order.customer_phone && (
                                        <p><strong>Phone:</strong> {order.customer_phone}</p>
                                    )}
                                    <p><strong>Order Type:</strong> {order.order_type.replace('_', ' ').toUpperCase()}</p>
                                    {order.address && (
                                        <p><strong>Address:</strong> {order.address}</p>
                                    )}
                                    {order.notes && (
                                        <p><strong>Notes:</strong> {order.notes}</p>
                                    )}
                                </div>
                            </div>

                            {/* Payment Form */}
                            <form onSubmit={handleSubmit}>
                                <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
                                
                                <div className="space-y-3 mb-6">
                                    <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="card"
                                            checked={data.payment_method === 'card'}
                                            onChange={e => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex items-center">
                                            <span className="text-2xl mr-3">💳</span>
                                            <div>
                                                <div className="font-semibold">Credit/Debit Card</div>
                                                <div className="text-sm text-gray-600">Pay with your card via Midtrans</div>
                                            </div>
                                        </div>
                                    </label>

                                    <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="transfer"
                                            checked={data.payment_method === 'transfer'}
                                            onChange={e => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex items-center">
                                            <span className="text-2xl mr-3">🏦</span>
                                            <div>
                                                <div className="font-semibold">Bank Transfer</div>
                                                <div className="text-sm text-gray-600">Transfer via internet banking</div>
                                            </div>
                                        </div>
                                    </label>

                                    <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="cash"
                                            checked={data.payment_method === 'cash'}
                                            onChange={e => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex items-center">
                                            <span className="text-2xl mr-3">💵</span>
                                            <div>
                                                <div className="font-semibold">Cash</div>
                                                <div className="text-sm text-gray-600">Pay with cash upon pickup/delivery</div>
                                            </div>
                                        </div>
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold text-lg"
                                >
                                    {processing ? 'Processing...' : `Pay Rp ${order.total.toLocaleString('id-ID')}`}
                                </button>
                            </form>

                            <div className="mt-6 text-center">
                                <Link 
                                    href={`/orders/${order.id}`}
                                    className="text-amber-600 hover:text-amber-700"
                                >
                                    ← Back to Order Details
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
