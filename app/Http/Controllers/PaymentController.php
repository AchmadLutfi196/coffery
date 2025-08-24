<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PaymentController extends Controller
{
    public function show(Order $order)
    {
        if ($order->payment_status === 'paid') {
            return redirect()->route('order.success', $order);
        }

        $order->load(['orderItems.menuItem']);

        // For now, we'll create a simple payment form
        // Later we can integrate with Midtrans
        $paymentToken = null;
        
        // TODO: Integrate with Midtrans
        // $paymentToken = $this->createMidtransToken($order);

        return Inertia::render('Payment/Show', [
            'order' => $order,
            'paymentToken' => $paymentToken,
        ]);
    }

    public function process(Request $request, Order $order)
    {
        $request->validate([
            'payment_method' => 'required|in:cash,card,transfer',
        ]);

        // For demo purposes, we'll mark as paid immediately
        // In real implementation, this would be handled by Midtrans callback
        $order->update([
            'payment_status' => 'paid',
            'payment_method' => $request->payment_method,
            'status' => 'confirmed',
        ]);

        return redirect()->route('order.success', $order);
    }

    public function success(Order $order)
    {
        $order->load(['orderItems.menuItem']);
        
        return Inertia::render('Payment/Success', [
            'order' => $order,
        ]);
    }

    public function callback(Request $request)
    {
        // TODO: Handle Midtrans callback
        // This will be called by Midtrans when payment status changes
        
        return response()->json(['status' => 'ok']);
    }

    // TODO: Implement Midtrans integration
    // private function createMidtransToken(Order $order)
    // {
    //     \Midtrans\Config::$serverKey = config('services.midtrans.server_key');
    //     \Midtrans\Config::$isProduction = config('services.midtrans.is_production');
    //     \Midtrans\Config::$isSanitized = true;
    //     \Midtrans\Config::$is3ds = true;

    //     $params = [
    //         'transaction_details' => [
    //             'order_id' => $order->order_number,
    //             'gross_amount' => (int) $order->total,
    //         ],
    //         'customer_details' => [
    //             'first_name' => $order->customer_name,
    //             'email' => $order->customer_email,
    //             'phone' => $order->customer_phone,
    //         ],
    //     ];

    //     $snapToken = \Midtrans\Snap::getSnapToken($params);
    //     return $snapToken;
    // }
}
