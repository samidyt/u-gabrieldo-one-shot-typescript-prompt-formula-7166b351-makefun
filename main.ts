import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — a reusable prompt a developer pastes
// to an AI coding agent to ship a clean, zero-bug TypeScript app in one pass.
const ENTRY = `You are a senior TypeScript engineer. Build [APP] — [one-line purpose] for [users] — in one shot with [STACK]. Rules: strict mode on; no \`any\`, no \`as\` casts, no \`// @ts-ignore\`, no \`eslint-disable\`. All functions typed; every error handled at the boundary with typed errors — never a silent catch or an unhandled promise. Deliver src/, tests, README with run steps; build [FEATURES] only, nothing extra. Tests: unit-test [CORE LOGIC] and add one end-to-end happy-path test. Gate (non-negotiable): \`npm run build && npm run lint && npm run test\` must all pass with zero warnings. Verify before shipping: run the app, exercise each feature, fix every bug, re-run the full gate. Report proof: build ✓, lint ✓, tests ✓ (n/n passing), manual ✓. If anything fails, fix and re-verify — never ship broken. Reuse anywhere: fill the [BRACKETS] per project — React, Next.js, or Node CLI — only [STACK] and [FEATURES] change; rules and gate never do. Zero known bugs: no TODOs, no stubs, no dead code.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
console.log(`Wrote /output/entry.txt: ${chars} chars, ${bytes} bytes`);
