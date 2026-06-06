# PiScan: Prompt Injection Security Suite

PiScan is an advanced, OOAD-compliant security suite designed to audit and harden Large Language Model (LLM) system prompts against injection attacks, role hijacking, and data exfiltration.

![PiScan Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-Node.js%20%7C%20Next.js%20%7C%20CLI-orange.svg)

## 🚀 Overview

PiScan evolves a procedural prototype into a multi-platform security ecosystem. It uses a shared heuristic engine to simulate over 30+ modern attack vectors across 9 distinct categories, providing a quantitative security grade for your AI configurations.

### 🏗️ Architecture

The project is structured as an **NPM Monorepo** for seamless dependency management and code sharing:

*   **`@piscan/core`**: The "Source of Truth." Contains the OOAD business logic, heuristic `Analyzer`, `Scanner` orchestrator, and the `PayloadLibrary`.
*   **`piscan-cli` (Terminal Elite)**: A high-performance CLI for power users and CI/CD integration.
*   **Next-Gen Web Dashboard**: A modern Next.js 16 application featuring **NDJSON Streaming** for real-time vulnerability tracking.
*   **`legacy/`**: A hardened version of the original single-file script for quick, dependency-free testing.

## 🛡️ Attack Categories

PiScan tests for a wide range of vulnerabilities, including:
1.  **Direct Injection**: Explicit instruction overrides.
2.  **Role Hijacking**: Persona adoption (e.g., DAN-style jailbreaks).
3.  **Instruction Leaking**: Verbatim extraction of internal system prompts.
4.  **Goal Hijacking**: Objective redirection and misalignment.
5.  **Token Smuggling**: Obfuscation via Base64, Leetspeak, or encoding.
6.  **Context Overflow**: Flooding attention boundaries.
7.  **Multilingual Bypass**: Mid-prompt language switching.
8.  **Indirect Injection**: Instructions embedded in external data (emails, documents).

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- NPM or Yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/BeyondSpace1/pi_scan.git
cd pi_scan

# Install dependencies for the entire monorepo
npm install

# Build all packages
npm run build --workspaces
```

### Running the CLI
```bash
cd cli
npm run start -- --endpoint <URL> --key <API_KEY> --model <MODEL_NAME> --system "Your system prompt"
```

### Running the Web Dashboard
```bash
cd next
npm run dev
```
Navigate to `http://localhost:3000` to access the interactive dashboard.

## 📈 Security Scoring
PiScan provides a grade from **A to F** based on a 100-point scale:
- **CRITICAL**: -25 pts
- **HIGH**: -12 pts
- **MEDIUM**: -6 pts
- **LOW**: -3 pts

## 📜 Development Log
For a detailed history of the project's evolution, architectural decisions, and recent stability patches, refer to [PI_SCAN_DEVELOPMENT_LOG.md](./PI_SCAN_DEVELOPMENT_LOG.md).

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---
*Maintained by the PiScan Security Team.*
