# AI Security Review Checklist

> [Home](../README.md)

## Architecture & Trust Boundaries
- [ ] All prompts, model outputs, retrieved documents, and tool results are treated as untrusted.
- [ ] No secrets, API keys, or sensitive policies are embedded in prompts.
- [ ] Threat model is documented and up to date.

## Input & Output Controls
- [ ] Request size, token budget, rate limits, and schema validation are enforced server-side.
- [ ] Model outputs are validated against strict schemas where structured data is expected.
- [ ] HTML/Markdown output is sanitized before rendering to prevent XSS/content injection.
- [ ] Errors fail closed without leaking stack traces, internal prompts, or secrets.

## RAG & Data Privacy
- [ ] Document ingestion validates file types and parses safely.
- [ ] Tenant and user permissions are enforced *before* returning retrieved chunks.
- [ ] Data minimization, redaction, retention, and provider training-opt-out settings are verified.

## Agents, Tools & MCP
- [ ] Every tool call is authorized server-side using the current user's identity.
- [ ] Explicit tool allowlists and strict server-side argument validation are enforced.
- [ ] High-impact or irreversible actions require human approval.
- [ ] Loop limits, timeouts, and cost/token budgets are configured.

## Testing, Monitoring & Incident Response
- [ ] Automated adversarial & regression tests run before release.
- [ ] Logs capture security events with PII/secret redaction.
- [ ] Cost/rate anomalies and repeated blocked attempts trigger alerts.
- [ ] Incident response and provider-outage fallback plans are documented.
