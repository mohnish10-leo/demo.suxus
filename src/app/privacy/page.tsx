import { Navbar } from "@/components/layout/Navbar";

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main className="container max-w-3xl px-4 md:px-6 py-24">
                <h1 className="text-3xl font-bold tracking-tight mb-4">Privacy Policy</h1>
                <p className="text-neutral-300 leading-relaxed">
                    TestCasePro AI stores requirement inputs and generated reports to provide the core product experience.
                    For support or data requests, contact mohnish1030@gmail.com.
                </p>
            </main>
        </div>
    );
}
