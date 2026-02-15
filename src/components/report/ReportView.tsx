"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Copy, CheckCircle2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useState } from "react";

export function ReportView({ markdown }: { markdown: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(markdown);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const blob = new Blob([markdown], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "test-cases.md";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Generated Test Suite</h2>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                        {copied ? <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> : <Copy className="w-4 h-4 mr-2" />}
                        {copied ? "Copied" : "Copy"}
                    </Button>
                    <Button variant="premium" size="sm" onClick={handleDownload}>
                        <Download className="w-4 h-4 mr-2" />
                        Download MD
                    </Button>
                </div>
            </div>

            <Card className="bg-neutral-900 border-neutral-800 p-8 overflow-hidden">
                <article className="prose prose-invert prose-blue max-w-none">
                    <ReactMarkdown>{markdown}</ReactMarkdown>
                </article>
            </Card>
        </div>
    );
}
