/**
 * Test-only overrides for {@link Commander}'s ambient dependencies. Both
 * fields default to the real `globalThis.process`/`globalThis.console` when
 * omitted.
 */
export interface CommanderInject {
    /** Replaces `globalThis.process` as the source of `argv`. */
    process?: {
        argv: string[];
    };

    /** Replaces `globalThis.console` (currently unused by {@link Commander} itself, but reserved for future logging). */
    console?: {
        log(...a: any[]): void;
    }
}