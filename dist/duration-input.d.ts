import type { PmItem, DeadlineRepairOptions, PrerequisiteGraph } from "./index.ts";
import type { CompletionIntervalOptions, ResolvedEstimate } from "./uncertainty.ts";
import type { ResourceScenarioOptions } from "./resources.ts";
import type { ScheduleSnapshot, ScheduleDriftOptions } from "./drift.ts";
import type { DurationCalibrationOptions } from "./calibration.ts";
import type { EffortWaitingItem, EffortWaitingOptions } from "./waiting.ts";
/** One refusal contract shared by every untrusted duration-input boundary. */
export interface DurationInputRefusal {
    ok: false;
    code: "invalid_estimate";
    message: string;
    remedy: string;
}
/** Validation returns detached data; numerical code never sees the untrusted object. */
export type DurationInputResult<T> = {
    ok: true;
    value: T;
} | DurationInputRefusal;
/** Canonical pretty JSON budget shared by saved-snapshot producers and validators. */
export declare const SCHEDULE_SNAPSHOT_MAX_BYTES: number;
/** File budget leaves room for the host envelope and additional pretty-print indentation. */
export declare const SCHEDULE_FILE_MAX_BYTES: number;
/** Read only an explicitly declared dictionary entry, including names inherited from Object.prototype. */
export declare function ownDurationValue<T>(record: Readonly<Record<string, T>> | undefined, key: string): T | undefined;
/** Positive forecast effort/observations span one second through 120 elapsed days; zero is explicit no work. */
export declare const DURATION_MINUTES: Readonly<{
    minimumPositive: number;
    maximum: 175200;
    legacyMaximum: number;
}>;
/** Detached graph entries keep mutable Map objects outside validation receipts. */
type ValidatedGraph = readonly (readonly [string, readonly string[]])[];
/** Internal schema outputs; callers obtain them only from successful validation receipts. */
export interface ValidatedInputs {
    waiting: {
        corpus: EffortWaitingItem[];
        graph?: ValidatedGraph;
        options: EffortWaitingOptions;
    };
    snapshot: ScheduleSnapshot;
    drift: {
        before: ScheduleSnapshot;
        after: ScheduleSnapshot;
        options: ScheduleDriftOptions;
    };
    sampling: {
        graph?: ValidatedGraph;
        corpus: PmItem[];
        options: Omit<CompletionIntervalOptions, "estimates"> & {
            estimates?: Record<string, Exclude<ResolvedEstimate, null>>;
        };
    };
    calibration: DurationCalibrationOptions;
    resources: {
        graph?: ValidatedGraph;
        corpus: PmItem[];
        options: ResourceScenarioOptions;
    };
    repair: {
        graph?: ValidatedGraph;
        corpus: PmItem[];
        options: DeadlineRepairOptions;
    };
    corpus: PmItem[];
    graph: ValidatedGraph | undefined;
    storedEstimate: number | undefined;
    historyPoint: {
        type?: string;
        tags?: string[];
        at: string;
        minutes?: number;
        completed_at?: string;
        closed_at?: string;
    };
    elapsed: number;
}
/** Marker keeps foreign malformed input separate from unavailable tracker evidence. */
export declare class DurationInputError extends Error {
    /** The answer a caller receives instead of the throw: code, message and remedy, with a remedy of its own for a snapshot that is too large. */
    readonly refusal: DurationInputRefusal;
    /** The kind of input that failed, as a path such as the corpus, an indexed entry or the byte count; the message repeats it. */
    readonly path: string;
    constructor(path: string);
}
/** Internal calculators accept only receipts minted by this module; forged values refuse. */
export declare function durationValidatedValue<K extends keyof ValidatedInputs>(kind: K, token: unknown): DurationInputResult<ValidatedInputs[K]>;
/** Boundary for SDK values, decoded CLI files/flags and SDK-read native fields; never throws. */
export declare function validateDurationInput<K extends keyof ValidatedInputs>(kind: K, input: unknown): DurationInputResult<ValidatedInputs[K]>;
/** Historical replay calls use the same schema, forwarding typed failures through the reader. */
export declare function requireDurationInput<K extends keyof ValidatedInputs>(kind: K, input: unknown): ValidatedInputs[K];
/** Decode numeric flag transport without coercing objects, symbols or other structured inputs. */
export declare function durationFlagNumber(value: unknown): unknown;
/** Decode the CLI CSV transport; array shape and probability bounds belong to the schema. */
export declare function durationFlagQuantiles(value: unknown): unknown;
/** Decode a supplied graph once, or clone already validated detached graph entries. */
export declare function durationInputGraph(stored: ValidatedGraph | undefined, override: PrerequisiteGraph | undefined): DurationInputResult<PrerequisiteGraph | undefined>;
/** Closed success contracts check every promised numeric/date leaf before any SDK/CLI return. */
type DurationOutputKind = "calibration" | "sampling" | "resources" | "repair" | "snapshot" | "drift" | "waiting";
/** Fail closed on arithmetic/domain defects, identifying the output field instead of serializing a bad number/date. */
export declare function validateDurationOutput<T>(kind: DurationOutputKind, value: T): T | DurationInputRefusal;
export {};
//# sourceMappingURL=duration-input.d.ts.map