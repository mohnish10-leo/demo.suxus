import { NextResponse } from "next/server";
import { getRazorpayClient } from "@/lib/razorpay";

export async function POST(req: Request) {
    void req;
    try {
        const paymentsEnabled = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";
        if (!paymentsEnabled) {
            return NextResponse.json(
                { error: "Payment portal is under development." },
                { status: 503 }
            );
        }

        const options = {
            amount: 900,
            currency: "USD",
            receipt: "rcpt_" + Date.now(),
        };

        const razorpay = getRazorpayClient();
        const order = await razorpay.orders.create(options);

        return NextResponse.json({ orderId: order.id });
    } catch (error) {
        console.error("Error creating order:", error);
        return NextResponse.json(
            { error: "Error creating order" },
            { status: 500 }
        );
    }
}
