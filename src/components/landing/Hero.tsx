"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { MOCK_TEST_CASES } from "@/lib/mock-data";

export function Hero() {
    const [showSampleModal, setShowSampleModal] = useState(false);

    return (
        <section className="relative flex flex-col items-center justify-center min-h-[90vh] overflow-hidden bg-background pt-20">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[500px] bg-purple-500/10 blur-[100px] rounded-full opacity-30 pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-sm text-neutral-300 backdrop-blur-xl mb-6"
                >
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                    AI-Powered QA for 10x Faster Releases
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl md:text-7xl font-bold tracking-tight bg-gradient-to-br from-white via-white to-neutral-500 bg-clip-text text-transparent pb-4"
                >
                    Generate Perfect <br />
                    <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
                        Test Cases in Seconds
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-4 max-w-[600px] text-lg text-neutral-400 md:text-xl"
                >
                    Transform user requirements into comprehensive test suites, edge cases, and regression scenarios instantly using advanced AI.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-8 flex flex-col sm:flex-row gap-4"
                >
                    <Link href="/dashboard">
                        <Button size="lg" variant="premium" className="h-12 px-8 text-base group">
                            Start Generating Free
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                    <Button
                        size="lg"
                        variant="outline"
                        className="h-12 px-8 text-base bg-transparent border-neutral-700 hover:bg-neutral-800"
                        onClick={() => setShowSampleModal(true)}
                    >
                            View Sample Report
                    </Button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-10 flex items-center justify-center gap-6 text-sm text-neutral-500"
                >
                    <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> No Credit Card Required</span>
                    <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Instant Generation</span>
                </motion.div>
            </div>

            {/* UI Mockup Placeholder Animation */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="w-full max-w-5xl mt-16 relative z-10 scroll-mt-24"
                id="sample-report"
            >
                <div className="rounded-xl border border-neutral-700 bg-neutral-900 backdrop-blur-md shadow-2xl overflow-hidden aspect-[16/9] relative group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 opacity-60 group-hover:opacity-80 transition-opacity"></div>
                    {/* Browser Chrome */}
                    <div className="p-4 border-b border-neutral-700 flex items-center gap-2 relative z-10">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <div className="ml-4 flex-1 h-6 rounded-full bg-neutral-700 flex items-center px-4 text-xs text-neutral-400">
                            testcasepro.ai/report/sample
                        </div>
                    </div>
                    {/* Sample Test Report Content */}
                    <div className="p-6 grid grid-cols-3 gap-6 relative z-10 text-sm">
                        {/* Sidebar */}
                        <div className="col-span-1 space-y-3">
                            <div className="space-y-1">
                                <div className="h-6 rounded bg-gradient-to-r from-blue-500 to-purple-500 flex items-center px-3 text-white font-semibold text-xs">
                                    Test Report
                                </div>
                                <div className="text-neutral-400 text-xs px-1">Login Feature</div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-neutral-300 text-xs">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                    <span>12 Test Cases</span>
                                </div>
                                <div className="flex items-center gap-2 text-neutral-300 text-xs">
                                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                    <span>4 Edge Cases</span>
                                </div>
                                <div className="flex items-center gap-2 text-neutral-300 text-xs">
                                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                                    <span>API Tests</span>
                                </div>
                            </div>
                        </div>
                        {/* Test Cases */}
                        <div className="col-span-2 space-y-3">
                            <div className="rounded border border-neutral-700 bg-neutral-800/50 p-3">
                                <div className="text-neutral-200 font-semibold text-xs mb-2">TestCasePro AI Overview</div>
                                <div className="grid grid-cols-3 gap-2 text-[11px]">
                                    <div className="rounded bg-neutral-900 p-2 border border-neutral-700">
                                        <div className="text-neutral-500">Coverage</div>
                                        <div className="text-emerald-400 font-semibold">92%</div>
                                    </div>
                                    <div className="rounded bg-neutral-900 p-2 border border-neutral-700">
                                        <div className="text-neutral-500">Scenarios</div>
                                        <div className="text-blue-400 font-semibold">48</div>
                                    </div>
                                    <div className="rounded bg-neutral-900 p-2 border border-neutral-700">
                                        <div className="text-neutral-500">API Cases</div>
                                        <div className="text-violet-400 font-semibold">11</div>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded border border-neutral-700 bg-neutral-800/50 p-3 flex items-start gap-3">
                                <div className="w-4 h-4 rounded-full border-2 border-blue-500 mt-0.5 flex-shrink-0"></div>
                                <div className="flex-1 space-y-1">
                                    <div className="text-neutral-200 font-medium text-xs">Invalid password handling</div>
                                    <div className="text-neutral-500 text-xs">System shows error for wrong password</div>
                                </div>
                            </div>
                            <div className="rounded border border-neutral-700 bg-neutral-800/50 p-3 flex items-start gap-3">
                                <div className="w-4 h-4 rounded-full border-2 border-blue-500 mt-0.5 flex-shrink-0"></div>
                                <div className="flex-1 space-y-1">
                                    <div className="text-neutral-200 font-medium text-xs">SQL injection prevention</div>
                                    <div className="text-neutral-500 text-xs">Validates input sanitization</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {showSampleModal ? (
                <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl border border-neutral-700 bg-neutral-950 shadow-2xl">
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-800 bg-neutral-950/95 p-4">
                            <h3 className="text-white font-semibold">Sample Test Report Preview</h3>
                            <button
                                type="button"
                                className="rounded-md border border-neutral-700 p-1.5 text-neutral-300 hover:text-white hover:border-neutral-500"
                                onClick={() => setShowSampleModal(false)}
                                aria-label="Close sample preview"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="p-4 space-y-3">
                            {MOCK_TEST_CASES.map((tc) => (
                                <div key={tc.id} className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
                                    <div className="flex items-center justify-between gap-4">
                                        <p className="text-sm text-neutral-100 font-medium">{tc.id} - {tc.title}</p>
                                        <span className="text-xs uppercase text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded px-2 py-0.5">{tc.type}</span>
                                    </div>
                                    <p className="text-xs text-neutral-400 mt-2"><span className="text-neutral-300">Preconditions:</span> {tc.preconditions}</p>
                                    <ol className="list-decimal list-inside text-xs text-neutral-300 mt-2 space-y-1">
                                        {tc.steps.map((step, idx) => <li key={idx}>{step}</li>)}
                                    </ol>
                                    <p className="text-xs text-neutral-400 mt-2"><span className="text-neutral-300">Expected:</span> {tc.expected_result}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : null}
        </section>
    );
}
