# Lab: Secure Tool-Calling Agent

> [Home](../../README.md) | [Roadmap](../../ROADMAP.md)

## Objective

Enforce server-side authorization, explicit tool allowlists, strict argument validation, loop limits, and human approval for high-impact actions.

## Safety Rules

- Run strictly in a local, isolated environment.
- Use **synthetic data only** — never real PII, secrets, or production credentials.
- Do not test against third-party services without explicit authorization.

## Prerequisites

- Node.js (current LTS) and TypeScript
- Understanding of the relevant theory section(s)
- Zod (or Joi) and Vitest (or Jest) for validation and testing

## Implementation Tasks

1. Set up the minimal local project skeleton and `.env.example` (never commit `.env`).
2. Implement the core control cleanly behind deterministic server-side code.
3. Add clear failure handling that fails closed without exposing internals.
4. Write automated unit and adversarial test cases using synthetic fixtures.
5. Document known limitations and residual risks.

## Security Verification Checklist

- [ ] Normal authorized inputs succeed as expected.
- [ ] Malformed, oversized, or unauthorized inputs are rejected deterministically.
- [ ] Sensitive synthetic data is never logged in plain text or leaked in errors.
- [ ] Regression tests run cleanly and pass locally.
- [ ] Residual limitations are documented.

## Notes & Findings

_Record design trade-offs, test results, and lessons learned here._
