# Agent Security Checklist

> [Home](../README.md)

- [ ] Each agent and tool operates under least privilege with scoped credentials.
- [ ] Only explicitly allowlisted tools are exposed to the model.
- [ ] Server-side code validates every tool argument (type, range, format, allowed destinations/paths).
- [ ] Server-side code verifies the end user's authorization on every tool invocation.
- [ ] High-impact, irreversible, financial, or destructive actions require human confirmation.
- [ ] Tool results are treated as untrusted data (not instructions) when returned to the model.
- [ ] Network egress, filesystem access, and sandbox/browser execution are tightly restricted.
- [ ] Max iteration count, timeouts, output-size limits, and token/cost budgets are enforced.
- [ ] Agent memory is scoped per user/tenant and screened against poisoning.
- [ ] All tool calls, arguments (redacted as needed), decisions, and outcomes are audited.
