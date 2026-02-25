import Link from "next/link";
import { NAV_LINKS, SITE_NAME } from "@/configs/constants";

const SOCIAL = [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "TikTok", href: "#" },
];

export default function Footer() {
    return (
        <footer className="bg-dark text-cream">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2 space-y-4">
                        <Link
                            href="/"
                            className="cursive text-4xl tracking-wider inline-block hover:text-gold transition-colors"
                        >
                            LayerZ
                        </Link>
                        <p className="font-sans text-sm text-cream/50 max-w-sm font-light leading-relaxed">
                            Elevating the art of pizza making. Handcrafted with passion, baked
                            to perfection in our wood-fired oven.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <p className="tech-label text-gold mb-6">Navigate</p>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="font-sans text-sm text-cream/50 hover:text-cream transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/policy"
                                    className="font-sans text-sm text-cream/50 hover:text-cream transition-colors"
                                >
                                    Policies
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social + Contact */}
                    <div>
                        <p className="tech-label text-gold mb-6">Connect</p>
                        <ul className="space-y-3 mb-8">
                            {SOCIAL.map((s) => (
                                <li key={s.label}>
                                    <a
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-sans text-sm text-cream/50 hover:text-cream transition-colors"
                                    >
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className="tech-label text-gold mb-3">Contact</p>
                        <p className="font-sans text-sm text-cream/50 font-light">
                            hello@layerz.com
                            <br />
                            +84 28 1234 5678
                        </p>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="font-sans text-xs text-cream/30">
                        &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
                    </p>
                    <p className="tech-label text-cream/20">Crafted with ❤️ in Saigon</p>
                </div>
            </div>
        </footer>
    );
}
