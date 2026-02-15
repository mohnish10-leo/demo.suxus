"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export function Pricing() {
    const [showPopup, setShowPopup] = useState(false);

    const handleGetStarted = () => {
        setShowPopup(true);
        window.setTimeout(() => setShowPopup(false), 3000);
    };

    return (
        <section id="pricing" className="py-24 bg-background relative overflow-hidden scroll-mt-24">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-neutral-400">Pay only when you generate.</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-md mx-auto relative group"
                >
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

                    <div className="relative bg-neutral-900 border border-neutral-800 rounded-xl p-8 shadow-2xl">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-white">Single Report</h3>
                                <p className="text-sm text-neutral-400 mt-1">Perfect for freelancers</p>
                            </div>
                            <div className="bg-blue-500/10 text-blue-400 text-xs px-2 py-1 rounded-full font-medium border border-blue-500/20">
                                Most Popular
                            </div>
                        </div>

                        <div className="mb-6">
                            <span className="text-4xl font-bold text-white">$9</span>
                            <span className="text-neutral-400">/report</span>
                        </div>

                        <Button className="w-full h-12 text-base mb-6" variant="premium" onClick={handleGetStarted}>
                            Get Started Now
                        </Button>

                        <ul className="space-y-4">
                            {[
                                "Unlimited input tokens (up to 2000 words)",
                                "Full markdown export",
                                "Functional + Edge Case coverage",
                                "Test Data Generation",
                                "History access forever"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center text-sm text-neutral-300">
                                    <Check className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>

            {showPopup ? (
                <div className="fixed bottom-6 right-6 z-[120] rounded-lg border border-amber-500/30 bg-neutral-900/95 px-4 py-3 text-sm text-amber-200 shadow-xl backdrop-blur-md">
                    Razorpay integration is currently under development.
                </div>
            ) : null}
        </section>
    );
}
