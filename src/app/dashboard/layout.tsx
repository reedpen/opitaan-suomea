import { Sidebar } from "@/components/Sidebar";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/auth");
    }

    // Fetch user profile stats
    const { data: profile } = await supabase
        .from("profiles")
        .select("streak_count, minutes_spent")
        .eq("id", user.id)
        .single();

    const streak = profile?.streak_count ?? 0;
    const minutes = profile?.minutes_spent ?? 0;

    return (
        <div className="min-h-screen bg-background">
            <Sidebar streak={streak} minutes={minutes} />
            <main className="pl-64 min-h-screen">
                <div className="max-w-4xl mx-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
