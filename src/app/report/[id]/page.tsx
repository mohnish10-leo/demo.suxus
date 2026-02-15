import { Navbar } from "@/components/layout/Navbar";
import { ReportView } from "@/components/report/ReportView";
import { supabase } from "@/lib/supabase";

export default async function ResultPage({ params }: { params: { id: string } }) {
    const { data: report, error } = await supabase
        .from("reports")
        .select("*")
        .eq("id", params.id)
        .single();

    if (error || !report) {
        if (params.id === "result") {
            return (
                <div className="min-h-screen bg-background text-foreground">
                    <Navbar />
                    <div className="container px-4 md:px-6 py-20 max-w-4xl mx-auto">
                        <ReportView markdown={`# Mock Generated Result \n\n(Because real DB insert might have been skipped in demo mode)\n\n### Functional Test Cases...`} />
                    </div>
                </div>
            )
        }

        return <div className="p-20 text-center text-white">Report not found.</div>;
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="container px-4 md:px-6 py-20 max-w-4xl mx-auto">
                <ReportView markdown={report.generated_output || "Generating..."} />
            </div>
        </div>
    );
}
