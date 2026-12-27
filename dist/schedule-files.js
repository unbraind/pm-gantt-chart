import { closeSync, constants, fstatSync, openSync, readSync } from "node:fs";
import { resolve } from "node:path";
import { SCHEDULE_FILE_MAX_BYTES } from "./duration-input.js";
/** A reason that a reader can act on. */
class ScheduleFileError extends Error {
}
/** Say why a file cannot be used, without repeating its content. */
function reasonOf(error) {
    if (error instanceof ScheduleFileError)
        return error.message;
    const code = error.code;
    if (code === "ENOENT")
        return "The file does not exist.";
    return code === "EACCES" || code === "EPERM" ? "You are not allowed to read the file." : "The file cannot be read.";
}
/** Decode strictly, so a damaged file is refused and not repaired in silence. */
function parseJson(bytes) {
    try {
        return JSON.parse(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes));
    }
    catch {
        throw new ScheduleFileError("The file is not valid JSON in UTF-8.");
    }
}
/** Read at most the declared budget plus one byte, including when a file grows after opening. */
export function readScheduleFile(raw, kind = "controls") {
    const limit = kind === "snapshot" ? SCHEDULE_FILE_MAX_BYTES : kind === "estimates" ? 65536 : 262144;
    try {
        if (typeof raw !== "string" || raw.length === 0)
            throw new ScheduleFileError("No file is given.");
        const fd = openSync(resolve(raw), constants.O_RDONLY | constants.O_NONBLOCK);
        try {
            const stat = fstatSync(fd);
            if (!stat.isFile())
                throw new ScheduleFileError("This is not a file.");
            if (stat.size > limit)
                throw new ScheduleFileError("The file is too large.");
            const buffer = Buffer.alloc(Math.min(limit + 1, 65536)), chunks = [];
            let used = 0;
            while (used <= limit) {
                const count = readSync(fd, buffer, 0, Math.min(buffer.length, limit - used + 1), null);
                if (count === 0)
                    break;
                chunks.push(Buffer.from(buffer.subarray(0, count)));
                used += count;
            }
            if (used > limit)
                throw new ScheduleFileError("The file is too large.");
            return { ok: true, value: parseJson(Buffer.concat(chunks, used)) };
        }
        finally {
            closeSync(fd);
        }
    }
    catch (error) {
        return { ok: false, code: "invalid_estimate", message: reasonOf(error),
            remedy: `Pass a JSON file of at most ${limit} bytes; do not shorten saved snapshots.` };
    }
}
//# sourceMappingURL=schedule-files.js.map