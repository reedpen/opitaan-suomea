import { createClient } from "@/utils/supabase/server";
import { DailyReviewCard } from "@/components/DailyReviewCard";
import { LearningPath } from "@/components/LearningPath";
import lesson1 from "@/lib/data/lesson_1.json";

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    // Fetch Nodes
    let { data: nodes } = await supabase
        .from("nodes")
        .select("*")
        .order("order_index", { ascending: true });

    if (!nodes || nodes.length === 0) {
        nodes = [{
            id: lesson1.id,
            title: lesson1.title,
            order_index: 0,
            content_md: lesson1.theory // Adding this to match schema roughly, though not strictly needed for the list view
        }];
    }

    // Mock user progress for now
    const userProgress: any[] = [];

    // Fetch SRS Items count due for review
    const { count } = await supabase
        .from("srs_items")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .lte("next_review", new Date().toISOString());

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">My Path</h1>
                <p className="text-gray-500">Keep going, you're doing great!</p>
            </header>

            <DailyReviewCard count={count || 0} />

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 min-h-[500px]">
                <LearningPath nodes={nodes || []} userProgress={userProgress} />
            </div>
        </div>
    );
}
