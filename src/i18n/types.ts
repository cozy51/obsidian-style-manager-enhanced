/**
 * English source text -> translation. Placeholders are numbered in source
 * order: `Hello ${name}` becomes 'Hello {0}'. Use a function when an argument
 * is itself an English word, or when an argument has to be dropped.
 */
export type Catalog = Record<string, string | ((...args: string[]) => string)>;
