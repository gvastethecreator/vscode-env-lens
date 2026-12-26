import type { EnvParseProblem } from "./model.ts";

export function problemMessage(problem: EnvParseProblem): string {
  switch (problem.code) {
    case "env-roll-call/invalid-key":
      // An invalid key can be a value fragment, so never quote it.
      return problem.key
        ? "The key name does not match the supported key grammar."
        : "The key name is empty.";
    case "env-roll-call/malformed-assignment":
      return problem.key
        ? `The assignment for key "${problem.key}" has unsupported trailing text.`
        : "Expected a KEY=value assignment.";
    case "env-roll-call/unterminated-quote":
      return problem.key
        ? `The quoted value for key "${problem.key}" is not terminated.`
        : "The quoted value is not terminated.";
    case "env-roll-call/duplicate-key":
      return `Key "${problem.key ?? ""}" is defined more than once.`;
    case "env-roll-call/unresolved-reference":
      return `Reference "${problem.key ?? ""}" has no definition in this file.`;
    case "env-roll-call/self-reference":
      return `Key "${problem.key ?? ""}" directly references itself.`;
  }
}
