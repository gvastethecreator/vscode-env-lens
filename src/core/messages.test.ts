import assert from "node:assert/strict";
import test from "node:test";
import { problemMessage } from "./messages.ts";
import type { EnvProblemCode } from "./model.ts";
import { parseEnv } from "./parser.ts";

const codes: readonly EnvProblemCode[] = [
  "env-roll-call/malformed-assignment",
  "env-roll-call/unterminated-quote",
  "env-roll-call/duplicate-key",
  "env-roll-call/unresolved-reference",
  "env-roll-call/self-reference",
];

test("maps every problem code to concise English copy", () => {
  for (const code of codes) {
    const message = problemMessage({ code, key: "PUBLIC_KEY", range: { start: 0, end: 1 } });
    assert.equal(message.length > 0, true);
    assert.equal(message.includes("PUBLIC_KEY"), true);
  }
});

test("diagnostic messages contain key names but never values", () => {
  const secret = "do-not-show-this-secret";
  const parsed = parseEnv(`VALID=${secret}\nBROKEN=\"${secret}\n${secret}==`);
  const messages = parsed.errors.map(problemMessage).join("\n");

  assert.equal(messages.includes("BROKEN"), true);
  assert.equal(messages.includes(secret), false);
});
