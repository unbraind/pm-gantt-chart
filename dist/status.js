import { normalizeStatusInput, readSettings, resolveRuntimeStatusRegistry } from "@unbrained/pm-cli/sdk";
/** The statuses of pm itself. The chart has a mark, a color and an order for each. */
export const PM_ITEM_STATUSES = ["open", "in_progress", "blocked", "closed", "canceled", "draft"];
/** Read the statuses of a project, its own ones included. */
export async function readStatusRegistry(pmRoot) {
    return resolveRuntimeStatusRegistry((await readSettings(pmRoot)).schema);
}
/** Find what a status means by its role, so that a status of the project's own, such as `review`, counts as work in progress. */
export function statusPhase(status, registry) {
    const id = normalizeStatusInput(status, registry) ?? status;
    const known = PM_ITEM_STATUSES.find((candidate) => candidate === id);
    if (known !== undefined)
        return known;
    if (registry.terminal_canceled_statuses.has(id))
        return "canceled";
    if (registry.terminal_statuses.has(id))
        return "closed";
    if (registry.blocked_statuses.has(id))
        return "blocked";
    return registry.active_statuses.has(id) ? "in_progress" : registry.draft_statuses.has(id) ? "draft" : "open";
}
//# sourceMappingURL=status.js.map