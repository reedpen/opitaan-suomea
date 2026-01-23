import Link from "next/link";
import { Flame, CheckCircle } from "lucide-react";

interface DailyReviewCardProps {
    count: number;
}

export function DailyReviewCard({ count }: DailyReviewCardProps) {
    const isCaughtUp = count === 0;

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8 flex items-center justify-between">
            <div>
                <h2 className="text-2xl font-bold text-primary mb-2">
                    {isCaughtUp ? "All caught up!" : "Daily Review"}
                </h2>
                <p className="text-gray-600">
                    {isCaughtUp
                        ? "Great job! You've completed all your reviews for today."
                        : `You have ${count} items ready for review.`}
                </p>
            </div>

            {isCaughtUp ? (
                <div className="w-16 h-16 bg-secondary/30 rounded-full flex items-center justify-center text-primary">
                    <CheckCircle className="w-8 h-8" />
                </div>
            ) : (
                <Link
                    href="/dashboard/review"
                    className="px-6 py-3 bg-accent text-white rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                    <Flame className="w-5 h-5" />
                    Review Now
                </Link>
            )}
        </div>
    );
}
