"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Database, LayoutTemplate, Bug, Code2 } from "lucide-react";

const features = [
    {
        title: "Instant Functional Tests",
        description: "Generates step-by-step functional test cases from simple requirement text, ready for execution.",
        icon: Zap,
    },
    {
        title: "Edge Case Detection",
        description: "AI analyzes your logic to find hidden edge cases and negative scenarios you might miss.",
        icon: ShieldCheck,
    },
    {
        title: "Structured API Scenarios",
        description: "Get comprehensive API test scenarios with payload suggestions and response validations.",
        icon: Database,
    },
    {
        title: "Regression Suites",
        description: "Automatically builds a regression suite to ensure new updates don't break existing features.",
        icon: Bug,
    },
    {
        title: "Export in Seconds",
        description: "Download results in clean Markdown, PDF, or copy directly to Jira/Linear.",
        icon: LayoutTemplate,
    },
    {
        title: "Developer Focused",
        description: "Built for devs and QA. Clean syntax, technical accuracy, and no fluff.",
        icon: Code2,
    },
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-neutral-950 relative scroll-mt-24">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
                        Everything you need for <span className="text-blue-500">Solid QA</span>
                    </h2>
                    <p className="text-lg text-neutral-400">
                        Stop writing manual test cases. Let AI handle the heavy lifting.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <Card className="bg-neutral-900/50 border-neutral-800 hover:bg-neutral-900 hover:border-blue-500/30 transition-all duration-300 backdrop-blur-sm group">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                                        <feature.icon className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <CardTitle className="text-xl text-white mb-2">{feature.title}</CardTitle>
                                    <CardDescription className="text-neutral-400 leading-relaxed">
                                        {feature.description}
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
