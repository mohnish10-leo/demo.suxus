"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

function GeneratingContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [status, setStatus] = useState<"verifying" | "generating" | "success" | "error">("verifying");
    const [errorMsg, setErrorMsg] = useState("");
    const hasCalled = useRef(false);

    useEffect(() => {
        if (hasCalled.current) return;

        const paymentId = searchParams.get("payment_id");
        const orderId = searchParams.get("order_id");
        const signature = searchParams.get("signature");
        const reportId = searchParams.get("report_id");

        if (!paymentId || !orderId || !signature) {
            setStatus("error");
            setErrorMsg("Invalid payment details.");
            return;
        }

        const verifyAndGenerate = async () => {
            hasCalled.current = true;
            try {
                // 1. Verify Payment
                setStatus("verifying");
                const res = await fetch("/api/verify-payment", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ paymentId, orderId, signature, reportId }),
                });

                if (!res.ok) {
                    const text = await res.text();
                    throw new Error(text || "Verification failed");
                }

                setStatus("generating");

                const data = await res.json();

                setStatus("success");
                // Redirect to result page
                setTimeout(() => {
                    router.push(`/report/${data.reportId || reportId || "result"}`);
                }, 1000);

            } catch (err: unknown) {
                setStatus("error");
                setErrorMsg(err instanceof Error ? err.message : "Payment verification failed.");
            }
        };

        verifyAndGenerate();
    }, [searchParams, router]);

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="container flex items-center justify-center min-h-[80vh] px-4">
                <Card className="max-w-md w-full p-8 bg-neutral-900 border-neutral-800 text-center">

                    {status === "verifying" && (
                        <div className="space-y-4">
                            <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
                            <h2 className="text-xl font-bold text-white">Verifying Payment...</h2>
                            <p className="text-neutral-400">Securely communicating with Razorpay.</p>
                        </div>
                    )}

                    {status === "generating" && (
                        <div className="space-y-4">
                            <div className="relative w-12 h-12 mx-auto">
                                <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-20"></div>
                                <Loader2 className="w-12 h-12 text-purple-500 animate-spin relative z-10" />
                            </div>
                            <h2 className="text-xl font-bold text-white">Generating Test Suite...</h2>
                            <p className="text-neutral-400">AI is analyzing requirements and creating edge cases.</p>
                        </div>
                    )}

                    {status === "success" && (
                        <div className="space-y-4">
                            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                            <h2 className="text-xl font-bold text-white">Complete!</h2>
                            <p className="text-neutral-400">Redirecting to your result...</p>
                        </div>
                    )}

                    {status === "error" && (
                        <div className="space-y-4">
                            <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                            <h2 className="text-xl font-bold text-white">Something went wrong</h2>
                            <p className="text-red-400 text-sm">{errorMsg}</p>
                            <a href="/dashboard" className="text-sm underline text-neutral-500 hover:text-white">Return to Dashboard</a>
                        </div>
                    )}

                </Card>
            </div>
        </div>
    );
}

export default function GeneratingPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-8 h-8 animate-spin text-neutral-500" />
            </div>
        }>
            <GeneratingContent />
        </Suspense>
    );
}
