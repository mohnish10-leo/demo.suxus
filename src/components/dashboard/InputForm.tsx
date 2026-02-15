"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Wand2 } from "lucide-react";
import { generatePreview } from "@/actions/generate";
import { useRouter } from "next/navigation";

export function InputForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [wordCount, setWordCount] = useState(0);
    const [errorMessage, setErrorMessage] = useState("");
    const router = useRouter();

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setErrorMessage("");

        const formData = new FormData(event.currentTarget);
        try {
            const result = await generatePreview(formData);
            router.push(`/preview/${result.reportId}`);
        } catch (error) {
            console.error(error);
            setIsLoading(false);
            setErrorMessage("Failed to process requirement. Please try again.");
        }
    }

    return (
        <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm">
            <CardContent className="pt-6">
                <form onSubmit={onSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="feature-name">Feature Name</Label>
                        <Input
                            id="feature-name"
                            name="featureName"
                            placeholder="e.g. User Authentication Flow"
                            required
                            className="bg-neutral-950 border-neutral-800 focus:border-blue-500/50"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="requirement">Requirements / User Stories</Label>
                        <Textarea
                            id="requirement"
                            name="requirement"
                            placeholder="As a user, I want to allow login via Email and Password..."
                            required
                            maxLength={12000}
                            onChange={(event) => {
                                const words = event.target.value.trim().split(/\s+/).filter(Boolean).length;
                                setWordCount(words);
                            }}
                            className="min-h-[300px] bg-neutral-950 border-neutral-800 focus:border-blue-500/50 font-mono text-sm leading-relaxed"
                        />
                        <p className="text-xs text-neutral-500 text-right">{wordCount} / 2000 words</p>
                    </div>

                    <Button type="submit" size="lg" className="w-full h-12 text-base" variant="premium" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Analyzing Requirements...
                            </>
                        ) : (
                            <>
                                <Wand2 className="mr-2 h-4 w-4" />
                                Generate Test Cases
                            </>
                        )}
                    </Button>
                    {errorMessage ? <p className="text-sm text-red-400">{errorMessage}</p> : null}
                </form>
            </CardContent>
        </Card>
    );
}
