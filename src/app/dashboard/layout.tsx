import { Navbar } from "@/components/layout/Navbar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Reusing Navbar for simplicity, but could be a distinct DashboardHeader */}
            <Navbar />
            <div className="pt-20 container px-4 md:px-6">
                {children}
            </div>
        </div>
    );
}
