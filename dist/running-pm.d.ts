/**
 * The command that starts the pm that runs this package. The first `pm` on the PATH can be another version, which
 * would read and write the project in its own way, and on Windows `pm` alone cannot be started. Outside of a running
 * pm, for example in a script that uses the SDK, the `pm` of the PATH is taken.
 */
export declare function runningPm(entry?: string): {
    command: string;
    prefix: string[];
};
//# sourceMappingURL=running-pm.d.ts.map