"use client";

import { Node } from "@/components/Node";

interface LearningPathProps {
    nodes: any[];
    userProgress: any[];
}

export function LearningPath({ nodes, userProgress }: LearningPathProps) {
    // Sort nodes by order_index
    const sortedNodes = [...nodes].sort((a, b) => a.order_index - b.order_index);

    // Determine status for each node
    // For now, let's assume linear progression.
    // Find the first incomplete node -> Current
    // All before -> Completed
    // All after -> Locked

    // In a real app, we'd check the userProgress map.
    // Let's mock it slightly better:
    // We need to know which nodes are completed.
    const completedNodeIds = new Set(userProgress.map((p) => p.node_id));

    // Find the first node that is NOT in completedNodeIds
    const currentNodeIndex = sortedNodes.findIndex(node => !completedNodeIds.has(node.id));

    // If all are completed, maybe the last one is current or we show a "Done" state.
    // If none are completed, the first one (index 0) is current.
    const effectiveCurrentIndex = currentNodeIndex === -1 ? sortedNodes.length : currentNodeIndex;

    return (
        <div className="flex flex-col items-center py-10 space-y-4">
            {sortedNodes.map((node, index) => {
                let status: "locked" | "current" | "completed" = "locked";

                if (completedNodeIds.has(node.id)) {
                    status = "completed";
                } else if (index === effectiveCurrentIndex) {
                    status = "current";
                }

                return (
                    <Node
                        key={node.id}
                        index={index}
                        title={node.title}
                        status={status}
                        onClick={() => console.log(`Clicked node ${node.id}`)}
                    />
                );
            })}
        </div>
    );
}
