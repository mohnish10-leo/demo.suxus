import { InputForm } from "@/components/dashboard/InputForm";

export default function DashboardPage() {
    return (
        <div className="max-w-4xl mx-auto py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">New Test Suite</h1>
                <p className="text-neutral-400">
                    Describe your feature or paste your requirement document. AI will generate the rest.
                </p>
            </div>

            <InputForm />
        </div>
    );
}
