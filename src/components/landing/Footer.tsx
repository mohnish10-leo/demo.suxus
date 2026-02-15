import Link from "next/link";

export function Footer() {
    return (
        <footer className="py-10 bg-neutral-950 border-t border-neutral-900">
            <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                <div className="text-neutral-400 text-sm space-y-1">
                    <p>(c) {new Date().getFullYear()} TestCasePro AI. All rights reserved.</p>
                    <p className="text-neutral-500">
                        Developed by Mohnish S | mohnish1030@gmail.com | 6374533636
                    </p>
                </div>
                <div className="flex items-center gap-6 text-sm text-neutral-400">
                    <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                    <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                    <Link href="mailto:mohnish1030@gmail.com" className="hover:text-white transition-colors">Contact</Link>
                </div>
            </div>
        </footer>
    );
}
