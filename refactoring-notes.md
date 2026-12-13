# Refactoring Notes — CS360 Assignment 6

## Baseline Evidence
- Created the `refactor` branch from `main` and recorded baseline `npm run lint`, `npm test`, and `npm start` output under `evidence/` before making edits.
- All starter tests in `test/report.test.js` passed prior to refactoring, and `npm start` produced the baseline sample report.

## Smells, Refactors, and Benefits

### 1. Duplicated Date & Elapsed-Time Logic (`RF-01`)
- **Smell:** `src/format.js` (`hoursSince`) and `src/week.js` (`isOverdueFor`) duplicated `new Date(...)` parsing, invalid-date checks, and hour-conversion math (including `3600000` in `src/week.js`).
- **Refactor:** Added a shared `elapsedHours` helper and `MS_PER_HOUR` constant in `src/format.js`, reused it in `hoursSince`, and updated `isOverdueFor` in `src/week.js` to call `elapsedHours` with `OVERDUE_HOURS`.
- **Benefit:** Centralizes timestamp parsing and hour calculation so future time-logic changes happen in one place without drift.

### 2. Long & High-Complexity Function (`RF-02`)
- **Smell:** `buildMaintenanceReport` in `src/report.js` combined input validation, age calculation, status and overdue counting, priority assignment, sorting, and report string formatting in one function.
- **Refactor:** Decomposed `src/report.js` into `buildRequestEntry`, `countRequests`, `sortReportEntries`, `formatMaintenanceReport`, and `buildMaintenanceReport`.
- **Benefit:** Separates concerns into smaller, focused functions that are easier to read, test, and maintain.

### 3. Hard-Coded Policy Values (`RF-03`)
- **Smell:** Priority age thresholds (`72`, `24`), priority ranks, overdue hours (`24`), priority labels, and status labels/ranks were embedded directly in `src/report.js` and `src/week.js`.
- **Refactor:** Created `src/policy.js` to hold policy constants (`OVERDUE_HOURS`, `HIGH_PRIORITY_AGE_HOURS`, `MEDIUM_PRIORITY_AGE_HOURS`, `PRIORITY_LABEL`, `PRIORITY_RANK`, `STATUS_RANK`) and `getStatusLabel`, and imported them in `src/report.js` and `src/week.js`.
- **Benefit:** Keeps policy rules in one module so thresholds or labels can be updated safely without touching report traversal or formatting logic.

### 4. Unclear Names & Inline Priority Branching (`RF-04`)
- **Smell:** Variables `d`, `n`, and `x` in `src/report.js` lacked domain context, and priority determination relied on inline `if / else if` and ternary branches.
- **Refactor:** Renamed `d`, `n`, and `x` to `reportEntries`, `totalRequests`, and `priority`, and added named priority predicates (`isHighPriority`, `isMediumPriority`) plus `determinePriority` in `src/policy.js`.
- **Benefit:** Makes priority criteria explicit and self-documenting.

## Verification
- Ran `npm test` after each commit and verified all tests passed.
- Compared `npm start` output against the baseline report to confirm the sample report stayed unchanged.
