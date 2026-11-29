# Explain schedule drift

Save two **input snapshots** with `pm gantt snapshot`, then compare them with
`pm gantt drift`. Dates are replayed with the existing resource scenario engine;
saved computed dates are never trusted as scheduling evidence. These operations
read the tracker and files; they do not apply schedules or import tracker state.

For two tasks `build` and `ship`, where `ship` is blocked by `build`, give each
an assignee and a 480 minute estimate. Save these controls as `resources.json`:

```json
{
  "from": "2026-10-19",
  "through": "2026-10-30",
  "timeZone": "UTC",
  "scenarios": [{
    "id": "reviewed",
    "owners": {
      "builder": {"weekdays":[1,2,3,4,5],"holidays":[],"minutesPerDay":480,"minutesPerWeek":2400,"totalMinutes":4800},
      "shipper": {"weekdays":[1,2,3,4,5],"holidays":[],"minutesPerDay":480,"minutesPerWeek":2400,"totalMinutes":4800}
    }
  }]
}
```

With `build` assigned to `builder` and `ship` to `shipper`:

```sh
pm gantt snapshot --scenarios resources.json --json > before.json
# After the reviewed estimate of build becomes 960 minutes:
pm gantt snapshot --scenarios resources.json --json > after.json
pm gantt drift --before before.json --after after.json --limit 10
pm gantt drift --before before.json --after after.json --json
```

`ship` moves from October 20 to October 21: `deltaDays: 1`, with a cause chain
`[build, ship]`. The `estimate` change identifies `build`, before=480 and
after=960. Reverting that estimate alone in the later scenario restores October
20; the witness records `restoredFinish` and `effectDays: 1`. Weekends, holidays,
daily/weekly/total capacity and shared owners use the same deterministic,
preemptible, civil-day allocator as `gantt resources`. Its stable-id heuristic is
reproducible, not an optimal schedule claim.

## Reading the result

- `before` / `after` are semantic SHA-256 references to the supplied snapshots.
  Dictionary, task, prerequisite, weekday and holiday ordering do not change them.
- `changes` lists reversible estimate, owner, prerequisite and calendar edits,
  with the old and new values. Effort/owner overrides are resolved at capture.
- `moved` includes changed finish dates and rows missing a finish date in
  either replay. When both finish dates are available, `deltaDays` is their
  exact civil-day difference. Individual reversal witnesses can trace a change
  along prerequisite chains or shared-owner contention in either scenario.
- `unchanged` collapses unchanged computed finish dates to ids plus the earlier
  snapshot reference. Terminal items have no computed resource-engine row.
- `gaps` preserves missing work, incomplete graphs, unknown status roles,
  unsupported scope/role/horizon changes and observational deadline edits.
  Per-row gaps retain unfinished dates and effects without an individual witness.
  A malformed snapshot refuses; semantically unsupported scheduling evidence
  returns explicit gaps with remedies and never invented causes.

Effects are **individual counterfactuals**, not additive contributions: each
replay restores one earlier input while keeping every other later input fixed.
Two interacting edits can mask each other, or individually over-explain a delta.
Do not sum `effectDays` or interpret the list as an exhaustive minimal causal set.
Scope, status-role, horizon or zone differences suppress all attribution; a
changed deadline is observational in this engine and cannot be a cause.
Unknown statuses are retained as gaps rather than treated as active or done.
Status meanings come from the tracker's SDK registry roles at capture time,
including custom active and terminal statuses. Snapshots are local evidence,
not signed attestations of a third party's role/graph declarations.

Null finish dates mean the bounded allocator did not finish. Their deltas stay
null. A capacity witness can prove a capacity shortfall; a heuristic's exhaustion
cannot prove no feasible ordering exists. Missing estimates/owners are never
filled by default. Explicit scenario work overrides remain visible saved inputs.
The package never changes item deadlines, estimates, relationships or statuses.
Calendar, work and estimate dictionaries use own entries only. Names such as
`constructor`, `toString` and `__proto__` are ordinary names, including during
calendar addition, removal and counterfactual reconstruction. JavaScript callers
can construct those dictionaries with `Object.fromEntries` or computed keys;
JSON object keys already declare own entries.

## SDK

```ts
import { PmClient, certifyCompleteListResult, readSettings, resolveRuntimeStatusRegistry } from "@unbrained/pm-cli/sdk";
import { captureScheduleScenario, explainScheduleDrift, validateScheduleSnapshot } from "pm-gantt-chart";

const sdk = new PmClient({ pmRoot });
const items = certifyCompleteListResult(await sdk.listAllComplete()).items;
const registry = resolveRuntimeStatusRegistry((await readSettings(pmRoot)).schema);
const captured = captureScheduleScenario(items, controls, registry, resolvedPrerequisites);
if (!captured.ok) throw new Error(captured.remedy);
const imported = validateScheduleSnapshot(JSON.parse(savedJson));
if (!imported.ok) throw new Error(imported.remedy);
const report = explainScheduleDrift(imported.value, captured.snapshot, { limit: 20 });
```

`resolvedPrerequisites` is the existing `PrerequisiteGraph`, obtained with the
package's registry-aware graph adapter. Supply the complete corpus and complete
resolved graph for custom relationship ordering. Omitting the graph uses the
existing built-in adapter. The CLI resolves configured relationship contracts
and certified complete reads itself. SDK acquisition uses public SDK exports and
the existing host context; no launcher-path or global-symlink resolution is used.

The CLI accepts either a bare `ScheduleSnapshot` or the `gantt snapshot --json`
envelope. Save with JSON and unbounded host output controls for larger corpora;
TOON is the compact human/agent report transport, not a JSON snapshot file.
Capture requires exactly one explicit alternative. `version: 1` snapshots contain
only ids, native statuses, resolved roles, effective owners/effort, resolved
prerequisites, observational deadlines, horizon/zone and calendars. They exclude
item titles, bodies, comments and tracker location. They contain no live target
revision, mutation plan or replay/idempotency key because nothing is applied.

## Bounds, validation and recovery

All saved inputs and producer outputs use one shared strict duration schema:
dense own-index arrays, closed scheduling objects, finite integer minute budgets,
real ISO dates, explicit time zone and no coercion of structured values. Bounds
are inherited from resource scenarios: 2000 corpus items, 200 active tasks,
5000 ordering edges, 50 owners, at most 366 inclusive days; task effort
0..175200, daily budget 0..1440, weekly 0..10080, total 0..527040 minutes.
At most 32 reversible edits are compared (34 engine evaluations). `--limit` is
1..200, default 20; it limits moved output rows, never the evaluated graph.
Unchanged references and exact totals survive truncation. Saved snapshot files
are bounded UTF-8 JSON at most **16 MiB**, including the CLI envelope and
whitespace. Each snapshot's canonical pretty JSON is capped at **4 MiB by the
shared schema**, in capture output, SDK validation and drift input alike. This
leaves transport headroom for host metadata, indentation and CRLF without
accepting successful captures that their consumer cannot read. If either file
is missing, unreadable, malformed JSON or over 16 MiB, the command exits 2
with `ok: false`, `invalid_estimate` and the bounded-file remedy. Its message
names the failing option, starting with `--before`. JSON, TOON and the SDK
command receipt carry the same diagnostic. A snapshot over the 4 MiB
canonical schema limit instead carries a dependency-complete scoping remedy.
Successful comparisons keep the host's row limits and output budgets.
When every scheduled row has the same computed finish date in both replays,
the comparison returns `ok: true` and `moved: []` in JSON. Tasks unfinished
in both replays can appear in `moved` with null finish dates, a null
`deltaDays` and the `unfinished_or_absent` gap, even for identical snapshots.
Check report-level gaps before using an empty `moved` array as evidence of a
complete replay.
Resource control files retain their 256 KiB limit;
uncertainty estimate maps retain 64 KiB. All three readers use the same bounded
open-descriptor reader, reject malformed UTF-8, enforce the cap again while
reading a growing file, and close the descriptor on success or refusal. Output numbers are validated before success. Date deltas span at most +/-3652424 civil days (the four-digit ISO date domain); individual effects stay within +/-366 days.
Typed refusals contain `code`, `message`, `remedy`; CLI refusals exit 2.
`comparison_too_large` asks for intermediate snapshots; `invalid_scenario`
asks for one alternative or a complete graph; `invalid_estimate` identifies
malformed/bounded input. Gap remedies request the missing evidence explicitly.

No importer, export-to-tracker, sync, selection, journal, lease, checkpoint or
shared mutation state is introduced. Old snapshots can be replayed after later
tracker changes without modifying any tracker. The seeded model test runs 500
operation sequences across effort, owners, prerequisites, deadlines and native
statuses, reads state back through the real SDK, round-trips CRLF/whitespace JSON,
replays older evidence and randomizes SDK custom status registries. Separate
boundary tests fuzz extreme inputs and emitted numbers.

## Without git

Capture, comparison and SDK serialization work in ordinary non-git trackers.
Comparison needs only two files and does not acquire a tracker. Packed regression
acceptance removes git from PATH and sets a discovery ceiling. Public data
validation uses read-only archived tracker documents in a non-git scratch project;
see [measured validation](schedule-drift-validation.md).
