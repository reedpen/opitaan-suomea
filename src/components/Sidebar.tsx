"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Clock, Map, BookOpen, Settings, LogOut } from "lucide-react";
import { clsx } from "clsx";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

interface SidebarProps {
    streak: number;
    minutes: number;
}

export function Sidebar({ streak, minutes }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push("/");
        router.refresh();
    };

    const navItems = [
        { name: "My Path", href: "/dashboard", icon: Map },
        { name: "Grammar Library", href: "/dashboard/library", icon: BookOpen },
        { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-50">
            {/* Logo */}
            <div className="p-6 border-b border-gray-100">
                <Link href="/dashboard" className="flex items-center gap-2 text-2xl font-bold text-primary">
                    <span>🌲</span> SisuLearn
                </Link>
            </div>

            {/* Stats Bar */}
            <div className="flex justify-around p-4 border-b border-gray-100 bg-gray-50">
                <div className="flex items-center gap-2 text-accent font-bold" title="Current Streak">
                    <Flame className="w-5 h-5 fill-current" />
                    <span>{streak}</span>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold" title="Minutes Spent">
                    <Clock className="w-5 h-5" />
                    <span>{minutes}m</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all",
                                isActive
                                    ? "bg-secondary/30 text-primary border border-secondary"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Daily Review CTA */}
            <div className="p-4">
                <Link
                    href="/dashboard/review"
                    className="flex items-center justify-center gap-2 w-full bg-accent text-white py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                    <Flame className="w-5 h-5" />
                    Daily Review
                </Link>
            </div>

            {/* Sign Out */}
            <div className="p-4 border-t border-gray-100">
                <button
                    onClick={handleSignOut}
                    className="flex items-center gap-3 px-4 py-3 w-full text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-xl font-semibold transition-all"
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
