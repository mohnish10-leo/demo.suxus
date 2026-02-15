import { NextResponse } from "next/server";
import crypto from "crypto";
import { generateTestCases } from "@/lib/generator";
import { supabase } from "@/lib/supabase";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
    try {
        const paymentsEnabled = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";
        if (!paymentsEnabled) {
            return NextResponse.json(
                { error: "Payment portal is under development." },
                { status: 503 }
            );
        }

        const { paymentId, orderId, signature, reportId } = await req.json();

        if (!paymentId || !orderId || !signature) {
            return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
        }

        const secret = process.env.RAZORPAY_KEY_SECRET;
        if (!secret) {
            return NextResponse.json({ error: "Payment gateway not configured." }, { status: 503 });
        }

        const body = orderId + "|" + paymentId;
        const expectedSignature = crypto
            .createHmac("sha256", secret)
            .update(body)
            .digest("hex");

        if (expectedSignature !== signature) {
            return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
        }

        const { data: reportData, error: dbError } = await supabase
            .from("reports")
            .select("input_text")
            .eq("id", reportId)
            .single();

        if (dbError || !reportData) {
            return NextResponse.json({ error: "Report not found" }, { status: 404 });
        }

        const requirementText = reportData.input_text;

        const aiResult = await generateTestCases(requirementText);

        let finalReportId = reportId;

        if (!reportId || reportId.startsWith("mock-")) {
            const { data } = await supabase.from("reports").insert({
                user_id: "00000000-0000-0000-0000-000000000000", // GUEST/DEMO USER ID (Ensure this user exists or RLS allows)
                input_text: requirementText,
                status: "paid",
                payment_id: paymentId,
                generated_output: aiResult,
            }).select().single();

            if (data) finalReportId = data.id;
            else finalReportId = randomUUID(); // Fallback
        } else {
            await supabase.from("reports").update({
                status: "paid",
                payment_id: paymentId,
                generated_output: aiResult,
            }).eq("id", reportId);
        }

        await supabase.from("payments").insert({
            user_id: "00000000-0000-0000-0000-000000000000",
            razorpay_payment_id: paymentId,
            razorpay_order_id: orderId || "",
            amount: 900,
            status: "captured",
        });

        return NextResponse.json({ success: true, reportId: finalReportId, result: aiResult });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Internal Server Error";
        console.error("Verification Error:", error);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
