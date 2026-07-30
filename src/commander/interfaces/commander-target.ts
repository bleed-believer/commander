import type { CommandResult, CommandDoc } from '@/command/interfaces/index.js';

/**
 * Contract that any command or router must satisfy to participate in a
 * {@link Commander} targets list.
 *
 * Both {@link Command} and {@link CommandRouter} implement this interface
 * structurally.
 */
export interface CommanderTarget {
    /**
     * Attempts to match and execute against the given argv.
     *
     * @param processLike - Object with an `argv` array. Defaults to `globalThis.process`.
     */
    run(processLike?: { argv: string[] }): Promise<CommandResult>;

    /**
     * Describes this target as one or more {@link CommandDoc}s.
     *
     * @param prefix - Path tokens contributed by an enclosing router.
     */
    docs(prefix?: string[]): CommandDoc[];
}