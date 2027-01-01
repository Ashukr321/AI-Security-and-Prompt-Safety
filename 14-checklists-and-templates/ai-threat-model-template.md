# AI Threat Model Template

> [Home](../README.md)

- **Application / Feature:** _Name_
- **Owner:** _Team / Person_
- **Date / Version:** _YYYY-MM-DD / v0.1_
- **Data Classification:** _Public / Internal / Confidential / Restricted_

## 1. Scope & Architecture Overview

_Summarize components, models, RAG stores, external APIs, tools, and user roles._

## 2. Assets to Protect

| Asset | Confidentiality | Integrity | Availability | Notes |
| --- | --- | --- | --- | --- |
| User / tenant data | High | High | Medium | |
| System prompts & policies | Medium | High | Low | Never store secrets here |
| Tool / API permissions | High | High | High | |
| Model budget / quotas | Low | Medium | High | |

## 3. Trust Boundaries & Untrusted Inputs

- User messages and uploaded files
- Retrieved documents / web pages / emails
- Tool outputs and third-party API responses
- Agent memory / conversation history

## 4. Threats & Mitigations

| ID | Threat | Category (e.g., OWASP LLM) | Likelihood | Impact | Mitigation | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T-01 | Direct/indirect prompt injection | LLM01 | | | | | |
| T-02 | Cross-tenant RAG data leakage | LLM02 / LLM08 | | | | | |
| T-03 | Unauthorized tool execution | LLM06 | | | | | |

## 5. Residual Risks & Open Questions

_Document risks that cannot be fully eliminated and how they are monitored._
