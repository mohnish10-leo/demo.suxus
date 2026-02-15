import { Navbar } from "@/components/layout/Navbar";

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main className="container max-w-3xl px-4 md:px-6 py-24">
                <h1 className="text-3xl font-bold tracking-tight mb-4">Terms of Service</h1>
                <p className="text-neutral-300 leading-relaxed">
                    TestCasePro AI is currently in active development. Generated content should be reviewed by your QA or engineering team before use in production workflows.
                </p>
            </main>
        </div>
    );
}
