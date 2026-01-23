export interface SRSItem {
    interval: number;
    ease_factor: number;
}

export interface ReviewResult {
    interval: number;
    ease_factor: number;
}

/**
 * Calculates the new interval and ease factor based on the SM-2 algorithm.
 * 
 * @param currentItem The current state of the item (interval, ease_factor).
 * @param grade The grade of the review (0-5). 
 *              0-2: Fail (reset interval)
 *              3-5: Pass (increase interval)
 * @returns The new state of the item.
 */
export function calculateSRS(currentItem: SRSItem, grade: number): ReviewResult {
    let { interval, ease_factor } = currentItem;

    if (grade >= 3) {
        if (interval === 0) {
            interval = 1;
        } else if (interval === 1) {
            interval = 6;
        } else {
            interval = Math.round(interval * ease_factor);
        }

        // Update ease factor
        // EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
        ease_factor = ease_factor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
        if (ease_factor < 1.3) ease_factor = 1.3;
    } else {
        // Fail
        interval = 1;
        // Ease factor remains the same or could be decreased, but standard SM-2 keeps it or slightly adjusts. 
        // We'll keep it as is for simplicity unless specified otherwise.
    }

    return { interval, ease_factor };
}

export function getNextReviewDate(interval: number): Date {
    const now = new Date();
    now.setDate(now.getDate() + interval);
    return now;
}
