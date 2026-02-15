import { Navbar } from "@/components/layout/Navbar";

export default function DocsPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main className="container max-w-3xl px-4 md:px-6 py-24">
                <h1 className="text-3xl font-bold tracking-tight mb-4">Documentation</h1>
                <p className="text-neutral-300 leading-relaxed mb-6">
                    TestCasePro AI converts product requirements into structured test scenarios.
                </p>
                <div className="space-y-4 text-neutral-300">
                    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
                        <h2 className="text-white font-semibold mb-2">1. Generate Preview</h2>
                        <p className="text-sm">Go to Dashboard, enter feature name and requirements, then generate preview cases.</p>
                    </div>
                    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
                        <h2 className="text-white font-semibold mb-2">2. Review Sample Structure</h2>
                        <p className="text-sm">Use the home-page sample preview modal to check report format before generating your own.</p>
                    </div>
                    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
                        <h2 className="text-white font-semibold mb-2">3. Payments</h2>
                        <p className="text-sm">Payments are currently under development and will be enabled once Razorpay setup is complete.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
