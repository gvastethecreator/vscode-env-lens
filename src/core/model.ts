export type EnvEol = "\n" | "\r\n" | "mixed";
export type EnvQuote = "none" | "single" | "double";

export type EnvProblemCode =
  | "env-roll-call/invalid-key"
  | "env-roll-call/malformed-assignment"
  | "env-roll-call/unterminated-quote"
  | "env-roll-call/duplicate-key"
  | "env-roll-call/unresolved-reference"
  | "env-roll-call/self-reference";

export interface SourceRange {
  readonly start: number;
  readonly end: number;
}

export interface EnvReference {
  readonly key: string;
  readonly range: SourceRange;
}

export interface EnvEntry {
  readonly key: string;
  readonly keyRange: SourceRange;
  readonly valueRange: SourceRange;
  readonly rawValue: string;
  readonly quote: EnvQuote;
  readonly references: readonly EnvReference[];
  readonly lineRange: SourceRange;
}

export interface EnvParseProblem {
  readonly code: EnvProblemCode;
  readonly range: SourceRange;
  readonly key?: string;
}

export interface ParsedEnvDocument {
  readonly sourceLength: number;
  readonly entries: readonly EnvEntry[];
  readonly comments: readonly SourceRange[];
  readonly errors: readonly EnvParseProblem[];
  readonly eol: EnvEol;
  readonly hasBom: boolean;
}

export const ENV_KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

export function isEnvKey(value: string): boolean {
  return ENV_KEY_PATTERN.test(value);
}
