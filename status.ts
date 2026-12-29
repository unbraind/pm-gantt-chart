import { normalizeStatusInput, readSettings, resolveRuntimeStatusRegistry, type RuntimeStatusRegistry } from "@unbrained/pm-cli/sdk";

/** The statuses of pm itself. The chart has a mark, a color and an order for each. */
export const PM_ITEM_STATUSES = ["open", "in_progress", "blocked", "closed", "canceled", "draft"] as const;
/** What a status means for the chart: its mark, color and order. */
export type StatusPhase = (typeof PM_ITEM_STATUSES)[number];

/** Read the statuses of a project, its own ones included. */
export async function readStatusRegistry(pmRoot: string): Promise<RuntimeStatusRegistry> {
  return resolveRuntimeStatusRegistry((await readSettings(pmRoot)).schema);
}

/** Find what a status means by its roles, so that a status of the project's own, such as `review`, counts as work in progress. */
export function statusPhase(status: string, registry: RuntimeStatusRegistry): StatusPhase {
  const id = normalizeStatusInput(status, registry) ?? status;
  if (registry.terminal_canceled_statuses.has(id)) return "canceled";
  if (registry.terminal_statuses.has(id)) return "closed";
  if (registry.blocked_statuses.has(id)) return "blocked";
  if (registry.draft_statuses.has(id)) return "draft";
  return id !== "open" && registry.active_statuses.has(id) ? "in_progress" : "open";
}

/** What the status of an item means. An item from a caller without a registry has the statuses of pm. */
export function phaseOf(item: { status: string; phase?: StatusPhase }): StatusPhase {
  const known = (value: string | undefined): StatusPhase | undefined => PM_ITEM_STATUSES.find((status) => status === value);
  return known(item.phase) ?? known(item.status) ?? "open";
}

/** Cut a text to a width between characters. An emoji counts as two, like the two cells it takes in a terminal and as `padEnd` counts it. */
export function cutText(text: string, width: number): string {
  let cut = "";
  for (const character of text) {
    if (cut.length + character.length > width) break;
    cut += character;
  }
  return cut;
}

/** Shorten a status name for a narrow column and keep both ends, so that `waiting_for_customer` and `waiting_for_approval` stay apart. */
export function shortStatus(name: string, width: number): string {
  const characters = Array.from(name), half = Math.floor((width - 1) / 2);
  return characters.length <= width ? name : [...characters.slice(0, half), "…", ...characters.slice(-half)].join("");
}

/** Whether work on an item is over, so that no plan counts it. */
export function isFinished(item: { status: string; phase?: StatusPhase }): boolean {
  return ["closed", "canceled"].includes(phaseOf(item));
}
