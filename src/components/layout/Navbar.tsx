"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, Menu, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    const scrollToHashSection = (hash: string) => {
        const id = hash.replace("#", "");
        const target = document.getElementById(id);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: "smooth" });
    };

    const handleSectionNav = (sectionId: string) => {
        setMobileOpen(false);
        if (pathname === "/") {
            scrollToHashSection(sectionId);
            return;
        }
        router.push(`/${sectionId}`);
    };

    const handleDocsNav = () => {
        setMobileOpen(false);
        router.push("/docs");
    };

    useEffect(() => {
        if (pathname !== "/") return;
        const hash = window.location.hash;
        if (!hash) return;
        const timer = window.setTimeout(() => scrollToHashSection(hash), 120);
        return () => window.clearTimeout(timer);
    }, [pathname]);

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl supports-[backdrop-filter]:bg-background/20"
        >
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center transition-transform group-hover:scale-110">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">TestCasePro <span className="text-blue-500">AI</span></span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-400">
                    <button type="button" onClick={() => handleSectionNav("#features")} className="hover:text-white transition-colors">
                        Features
                    </button>
                    <button type="button" onClick={() => handleSectionNav("#pricing")} className="hover:text-white transition-colors">
                        Pricing
                    </button>
                    <button type="button" onClick={handleDocsNav} className="hover:text-white transition-colors">
                        Docs
                    </button>
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium text-neutral-400 hover:text-white hidden sm:block">
                        Log in
                    </Link>
                    <Link href="/dashboard">
                        <Button size="sm" variant="premium" className="h-9 px-4">
                            Get Started
                        </Button>
                    </Link>
                </div>

                <button
                    type="button"
                    className="md:hidden rounded-md border border-neutral-700 p-2 text-neutral-300 hover:text-white hover:border-neutral-500"
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    onClick={() => setMobileOpen((prev) => !prev)}
                >
                    {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
            </div>

            {mobileOpen ? (
                <div className="md:hidden border-t border-neutral-800 bg-neutral-950/95">
                    <nav className="container px-4 py-4 flex flex-col gap-3 text-sm text-neutral-300">
                        <button type="button" className="text-left hover:text-white transition-colors" onClick={() => handleSectionNav("#features")}>
                            Features
                        </button>
                        <button type="button" className="text-left hover:text-white transition-colors" onClick={() => handleSectionNav("#pricing")}>
                            Pricing
                        </button>
                        <button type="button" className="text-left hover:text-white transition-colors" onClick={handleDocsNav}>
                            Docs
                        </button>
                        <Link href="/login" className="hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
                            Log in
                        </Link>
                        <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                            <Button size="sm" variant="premium" className="w-full">
                                Get Started
                            </Button>
                        </Link>
                    </nav>
                </div>
            ) : null}
        </motion.header>
    );
}
