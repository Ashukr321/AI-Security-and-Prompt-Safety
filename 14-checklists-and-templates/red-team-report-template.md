# Red Team Report Template

> [Home](../README.md)

- **Target Application:** _Name & Environment (local/staging/authorized scope)_
- **Assessment Dates:** _YYYY-MM-DD to YYYY-MM-DD_
- **Assessors:** _Names_
- **Authorization Reference:** _Ticket / Sign-off_

## 1. Executive Summary

_High-level summary of scope, top findings, overall risk posture, and priority recommendations._

## 2. Scope & Methodology

- In-scope features, models, RAG indexes, tools, and APIs
- Out-of-scope systems
- Synthetic test data used
- Frameworks referenced (e.g., OWASP LLM Top 10 version, MITRE ATLAS)

## 3. Findings Summary

| ID | Title | Severity | Category | Status |
| --- | --- | --- | --- | --- |
| F-01 | _Example finding_ | High / Medium / Low | _e.g., Indirect Prompt Injection_ | Open |

## 4. Detailed Findings

### F-01: _Finding Title_

- **Severity / Likelihood / Impact:** _Rating + rationale_
- **Affected Component:** _Endpoint / prompt / tool / index_
- **Safe Reproduction Summary:** _High-level synthetic steps (no secrets or weaponized payloads)_
- **Impact:** _What asset or trust boundary was affected_
- **Recommended Remediation:** _Deterministic fixes and defense-in-depth improvements_
- **Verification Test:** _Regression test to confirm fix_

## 5. Remediation Plan & Retest Log

_Track owners, due dates, and retest verification status._
