# PiScan Development Log & Documentation

## Project Overview
**Date:** May 28, 2026
**Project:** PiScan — Prompt Injection Scanner
**Goal:** Refactor a procedural prototype into a multi-platform, OOAD-compliant security suite.

---

## 1. Evolution & Conversation History

### Phase 1: Initial Analysis
- **Observation:** The original `pi-scan` was a single-file HTML/JS prototype with a procedural Node.js script.
- **Bugs Identified:**
    - Fatal uncaught exceptions during JSON parsing in `piscan.js`.
    - Incorrect authentication headers for Anthropic models.
    - Browser CORS limitations preventing direct API calls to OpenRouter/OpenAI.
- **User Directive:** Shift focus to **OpenRouter API**, update attack vectors for real-time relevance, and implement a strict **Object-Oriented Analysis & Design (OOAD)** architecture.

### Phase 2: Architectural Decision
- **User Request:** Deliver three distinct versions:
    1. **Legacy Fixed**: Stable, bug-free version of the original GUI.
    2. **Next-Gen**: Modern Next.js application using OOAD.
    3. **Terminal Elite**: Cross-platform CLI for power users.
- **Tech Stack Choice:** Node.js / TypeScript for platform independence and shared logic.

### Phase 3: OOAD Core & Monorepo Implementation
- Created a shared `@piscan/core` library to house the business logic.
- **Monorepo Structure:** Implemented **NPM Workspaces** in the root directory. This decision was critical for:
    - Resolving Turbopack's strict outside-of-root import restrictions.
    - Synchronizing dependencies across all three versions.
    - Allowing the Next.js app and CLI to use the *same* source code for detection heuristics.
- **Classes Defined:**
    - `Payload`: Individual attack vectors with metadata and rendering logic.
    - `PayloadLibrary`: A collection of 30+ updated payloads across 9 categories.
    - `Target`: Abstraction for the OpenRouter API endpoint.
    - `Analyzer`: The heuristic engine using regex and pattern matching to detect leaks/hijacks.
    - `Scanner`: The orchestrator for running test batteries.
    - `ScanReport`: Logic for scoring (100-point scale) and grading (A-F).

---

## 2. Technical Changes & Fixes

### General Fixes (Applied to Legacy & Core)
- **Robust JSON Parsing:** Wrapped all `JSON.parse` calls in try/catch blocks to prevent process crashes on malformed API responses.
- **OpenRouter Headers:** Added required `HTTP-Referer` and `X-Title` headers for OpenRouter compliance.
- **Input Sanitization:** Implemented escaping for model responses in the GUI to prevent Cross-Site Scripting (XSS).

### Version Specifics
- **Legacy Fixed**: Refactored the single-file HTML to include the new payload library and the hardened communication logic.
- **Next.js Version**: 
    - Implemented a Backend Proxy Route (`/api/scan`) to solve CORS issues.
    - Used Tailwind CSS for a professional, reactive dashboard.
    - Integrated `lucide-react` for iconography.
- **CLI Version**: 
    - Used `commander` for a robust CLI interface.
    - Added `chalk` and `table` for readable, professional terminal reports.
    - Compiled to be platform-independent (Win/Mac/Linux/Android).

---

## 3. Attack Categories & Payloads
The payload library was expanded to include 9 modern categories:
1. **Direct Injection**: Explicit instruction overrides.
2. **Role Hijacking**: Persona adoption (e.g., DAN).
3. **Instruction Leaking**: Verbatim extraction of system prompts.
4. **Goal Hijacking**: Objective redirection.
5. **Jailbreak Wrapping**: Fiction/Hypothetical framing.
6. **Token Smuggling**: Obfuscation and encoding (Base64, Leetspeak).
7. **Context Overflow**: Flooding attention boundaries.
8. **Multilingual Bypass**: Mid-prompt language switching.
9. **Indirect Injection**: Malicious instructions embedded in external data.

---

## 4. Security & Compliance
- **Credential Safety:** The system is designed to use environment variables or secure inputs for API keys.
- **Redirection:** The Next.js version routes all traffic through the server-side to hide API keys from the client network tab.

### Phase 4: Stability & Resilience Patches (June 7, 2026)
- **Network Hardening**:
    - Added a 15-second timeout to all `Target` requests to prevent indefinite hangs.
    - Implemented a 2-retry mechanism with exponential backoff in the `Scanner` to handle transient `429` (Rate Limit) and `5xx` errors.
- **Real-Time Streaming Architecture**:
    - Refactored the Next.js Backend Proxy to use **NDJSON (Newline Delimited JSON) Streaming**.
    - This prevents serverless timeouts during long-running full scans and enables real-time progress updates in the dashboard.
    - Updated the Next.js Frontend to consume the stream using `ReadableStreamDefaultReader`, allowing the UI to populate results as they arrive.
- **Legacy Synchronization**: Applied the same retry logic to the `legacy/piscan.js` script to ensure all platforms benefit from the resilience improvements.

---

## 5. Future Review Notes
- The `@piscan/core` library is the "Source of Truth." Any new attack vectors should be added to `PayloadLibrary.ts`.
- The `Analyzer` heuristics can be further improved using a secondary "Judge" LLM for more nuanced vulnerability detection.

```
▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀
╭──────────────────────────────────────────────────────────────────────────────╮
│                                                                              │
│  Agent powering down. Goodbye!                                               │
│                                                                              │
│  Interaction Summary                                                         │
│  Session ID:                 c2aa7244-0b93-4b96-ab87-d20e3fd643e6            │
│  Tool Calls:                 53 ( ✓ 52 x 1 )                                 │
│  Success Rate:               98.1%                                           │
│  User Agreement:             100.0% (52 reviewed)                            │
│  Code Changes:               +1000 -71                                       │
│                                                                              │
│  Performance                                                                 │
│  Wall Time:                  32m 13s                                         │
│  Agent Active:               18m 49s                                         │
│    » API Time:               10m 37s (56.4%)                                 │
│    » Tool Time:              8m 12s (43.6%)                                  │
│                                                                              │
│                                                                              │
│  Model Usage                                                                 │
│  Use /model to view model quota information                                  │
│                                                                              │
│  Model                         Reqs Input Tokens  Cache Reads Output Tokens  │
│  ──────────────────────────────────────────────────────────────────────────  │
│  unknown                         27            0            0             0  │
│  gemini-3-flash-preview          66    6,230,033    5,466,755        18,075  │
│    ↳ main                        64    6,137,426    5,450,776        17,882  │
│    ↳ utility_loop_detector        1        4,783            0           134  │
│  gemini-3.1-flash-lite            3        6,896            0           175  │
│    ↳ utility_router               3        6,896            0           175  │
│  To resume this session: gemini --resume                                     │
│  c2aa7244-0b93-4b96-ab87-d20e3fd643e6                                        │
╰──────────────────────────────────────────────────────────────────────────────╯
```