import { PreviewReport } from "@/components/preview/PreviewReport";
import { Navbar } from "@/components/layout/Navbar";

export default function PreviewPage({ params }: { params: { id: string } }) {
    void params;
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="container px-4 md:px-6 py-24 max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Test Case Preview</h1>
                    <p className="text-neutral-400">
                        Generated from your requirements. Unlock to view the complete analysis.
                    </p>
                </div>
                <PreviewReport />
            </div>
        </div>
    );
}
