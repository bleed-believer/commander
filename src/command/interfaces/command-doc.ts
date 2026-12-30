/** Describes a single command's flag for help/documentation output, as produced by `docs()`. */
export interface CommandDocFlag {
    /** Kebab-case CLI name (e.g. `dryRun` → `dry-run`), as the user must type it. */
    name: string;

    /** Declared flag type, mirrored from {@link FlagDescriptor.type}. */
    type: 'boolean' | 'string' | 'number';

    /** Single-character shorthand without the dash (e.g. `D` for `-D`), mirrored from {@link FlagDescriptor.short}. `undefined` if none was given. */
    short?: string;

    /** `true` if the flag is required, mirrored from {@link FlagDescriptor.required} (defaults to `false` when unset). */
    required: boolean;

    /** Human-readable explanation of the flag, mirrored from {@link FlagDescriptor.description}. */
    description: string | undefined;
}

/**
 * Flattened, serializable description of a single command, as produced by
 * `docs()` on {@link Command}, {@link CommandRouter}, and {@link Commander}.
 *
 * Intended for building help text or `--help` output: `path` is the full
 * sequence of literal/alias/capture tokens (including any router path
 * prefixes) a user would type to reach this command.
 */
export interface CommandDoc {
    /**
     * Full sequence of positional tokens leading to this command, in the
     * exact template syntax (e.g. `['pkg', 'install(i)', ':packages+']`),
     * with any enclosing router `path` prefixes prepended and empty tokens
     * (from a flags-only or default command) omitted.
     */
    path: string[];

    /** The command's {@link CommandOptions.description}, or `undefined` if none was given. */
    description: string | undefined;

    /** One entry per declared flag, in declaration order. Empty if the command has no flags. */
    flags: CommandDocFlag[];
}
