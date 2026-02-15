"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Sparkles, Loader2, Wrench } from "lucide-react";
import { MOCK_TEST_CASES } from "@/lib/mock-data";

export function PreviewReport() {
    const [loading, setLoading] = useState(false);
    const [paymentMessage, setPaymentMessage] = useState("");
    const paymentsEnabled = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

    const handlePayment = async () => {
        setLoading(true);
        if (!paymentsEnabled) {
            setPaymentMessage("Payment portal is currently under development. Please try again soon.");
            setLoading(false);
            return;
        }
        setLoading(false);
    };

    return (
        <div className="space-y-8">
            {paymentMessage ? (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 text-amber-200 text-sm flex items-start gap-3">
                    <Wrench className="w-4 h-4 text-amber-400 mt-0.5" />
                    <div>
                        <p className="font-medium">Payments Temporarily Unavailable</p>
                        <p className="text-amber-300/90">{paymentMessage}</p>
                    </div>
                </div>
            ) : null}

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-blue-200 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>This is a preview. The full high-coverage suite with Edge Cases & API tests is locked.</span>
            </div>

            <div className="grid gap-4">
                {MOCK_TEST_CASES.map((tc) => (
                    <Card key={tc.id} className="bg-neutral-900 border-neutral-800">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-base font-medium text-neutral-200">
                                    <span className="text-neutral-500 mr-2">{tc.id}</span>
                                    {tc.title}
                                </CardTitle>
                                <span className={`text-xs px-2 py-1 rounded bg-neutral-800 text-neutral-400 uppercase`}>
                                    {tc.type}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm text-neutral-400 space-y-2">
                            <div>
                                <span className="font-semibold text-neutral-500">Preconditions:</span> {tc.preconditions}
                            </div>
                            <div>
                                <span className="font-semibold text-neutral-500">Steps:</span>
                                <ol className="list-decimal list-inside pl-2 mt-1 space-y-1">
                                    {tc.steps.map((step, idx) => (
                                        <li key={idx}>{step}</li>
                                    ))}
                                </ol>
                            </div>
                            <div>
                                <span className="font-semibold text-neutral-500">Expected:</span> {tc.expected_result}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Blurred / Locked Section */}
            <div className="relative mt-8">
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-b from-transparent to-neutral-950/90 h-full p-6 text-center">
                    <div className="bg-neutral-900/90 backdrop-blur-xl border border-neutral-800 p-8 rounded-2xl shadow-2xl max-w-md w-full">
                        <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lock className="w-5 h-5 text-neutral-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Unlock Full Test Suite</h3>
                        <p className="text-neutral-400 mb-6">
                            Get Access to 50+ Test Cases including:
                        </p>
                        <ul className="text-left text-sm text-neutral-300 space-y-2 mb-8 bg-neutral-950/50 p-4 rounded-lg">
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Regression Scenarios</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Security Edge Cases</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> JSON API Payloads</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Performance Constraints</li>
                        </ul>
                        <Button onClick={handlePayment} size="lg" className="w-full h-12 text-base shadow-lg shadow-blue-500/20" variant="premium" disabled={loading}>
                            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Open Payment Portal"}
                        </Button>
                        <p className="text-xs text-neutral-500 mt-4">One-time payment. Razorpay integration is currently under development.</p>
                    </div>
                </div>

                {/* Fake blurred content behind */}
                <div className="opacity-30 blur-sm pointer-events-none select-none space-y-4" aria-hidden="true">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-32 bg-neutral-900/50 rounded-lg border border-neutral-800 p-4">
                            <div className="h-4 w-1/3 bg-neutral-800 rounded mb-4"></div>
                            <div className="space-y-2">
                                <div className="h-2 w-full bg-neutral-800/50 rounded"></div>
                                <div className="h-2 w-5/6 bg-neutral-800/50 rounded"></div>
                                <div className="h-2 w-4/6 bg-neutral-800/50 rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
