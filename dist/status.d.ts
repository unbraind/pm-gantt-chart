import { type RuntimeStatusRegistry } from "@unbrained/pm-cli/sdk";
/** The statuses of pm itself. The chart has a mark, a color and an order for each. */
export declare const PM_ITEM_STATUSES: readonly ["open", "in_progress", "blocked", "closed", "canceled", "draft"];
/** What a status means for the chart: its mark, color and order. */
export type StatusPhase = (typeof PM_ITEM_STATUSES)[number];
/** Read the statuses of a project, its own ones included. */
export declare function readStatusRegistry(pmRoot: string): Promise<RuntimeStatusRegistry>;
/** Find what a status means by its roles, so that a status of the project's own, such as `review`, counts as work in progress. */
export declare function statusPhase(status: string, registry: RuntimeStatusRegistry): StatusPhase;
/** What the status of an item means. An item from a caller without a registry has the statuses of pm. */
export declare function phaseOf(item: {
    status: string;
    phase?: StatusPhase;
}): StatusPhase;
/** Cut a text to a width between characters. An emoji counts as two, like the two cells it takes in a terminal and as `padEnd` counts it. */
export declare function cutText(text: string, width: number): string;
/** Shorten a status name for a narrow column and keep both ends, so that `waiting_for_customer` and `waiting_for_approval` stay apart. */
export declare function shortStatus(name: string, width: number): string;
/** Whether work on an item is over, so that no plan counts it. */
export declare function isFinished(item: {
    status: string;
    phase?: StatusPhase;
}): boolean;
//# sourceMappingURL=status.d.ts.map