# Learning Roadmap

A structured 10-stage path through **AI Security & Prompt Safety**. Check off each stage as you complete its notes, exercises, and review questions.

## Stage 1 — Foundations and Threat Modeling
- [ ] Complete [00-foundations](00-foundations/)
  - AI security fundamentals, LLM app architecture, security vs. safety vs. privacy
  - Threat modeling, trust boundaries, assets/risks, shared responsibility model
- [ ] Draft your first threat model using [ai-threat-model-template.md](14-checklists-and-templates/ai-threat-model-template.md)

## Stage 2 — Prompt Injection, Jailbreaks, and Instruction Conflicts
- [ ] Complete [01-prompt-security](01-prompt-security/)
  - Message roles, direct/indirect/multimodal injection, jailbreaks
  - Instruction hierarchy, prompt leaking, conversation attacks, mitigations & limits

## Stage 3 — Guardrails and Input/Output Validation
- [ ] Complete [02-guardrails](02-guardrails/)
- [ ] Complete [04-input-output-security](04-input-output-security/)
- [ ] Build Labs 01–04 in [13-practical-labs](13-practical-labs/)

## Stage 4 — OWASP LLM Risks
- [ ] Complete [03-owasp-llm-security](03-owasp-llm-security/README.md)
- [ ] Verify the current version and date of the OWASP Top 10 for LLM Applications

## Stage 5 — RAG Security and Access Control
- [ ] Complete [05-rag-security](05-rag-security/)
- [ ] Build [05-secure-rag-document-assistant](13-practical-labs/05-secure-rag-document-assistant/)
- [ ] Review [rag-security-checklist.md](14-checklists-and-templates/rag-security-checklist.md)

## Stage 6 — Agent, Tool-Calling, and MCP Security
- [ ] Complete [06-ai-agent-security](06-ai-agent-security/)
- [ ] Build [06-secure-tool-calling-agent](13-practical-labs/06-secure-tool-calling-agent/)
- [ ] Build [07-mcp-server-security-demo](13-practical-labs/07-mcp-server-security-demo/)
- [ ] Review [agent-security-checklist.md](14-checklists-and-templates/agent-security-checklist.md)

## Stage 7 — Privacy, Identity, and Supply-Chain Security
- [ ] Complete [07-identity-api-and-access-control](07-identity-api-and-access-control/)
- [ ] Complete [08-data-privacy-and-compliance](08-data-privacy-and-compliance/)
- [ ] Complete [09-model-and-supply-chain-security](09-model-and-supply-chain-security/)

## Stage 8 — Red Teaming and Automated Regression Testing
- [ ] Complete [10-red-teaming-and-testing](10-red-teaming-and-testing/)
- [ ] Build [08-ai-security-test-runner](13-practical-labs/08-ai-security-test-runner/)
- [ ] Write a sample report using [red-team-report-template.md](14-checklists-and-templates/red-team-report-template.md)

## Stage 9 — Monitoring and Incident Response
- [ ] Complete [11-monitoring-and-incident-response](11-monitoring-and-incident-response/)
- [ ] Complete [12-secure-architecture](12-secure-architecture/)
- [ ] Adapt [incident-response-template.md](14-checklists-and-templates/incident-response-template.md)

## Stage 10 — Capstone Production Review
- [ ] Complete [09-production-security-review](13-practical-labs/09-production-security-review/)
- [ ] Run through [ai-security-review-checklist.md](14-checklists-and-templates/ai-security-review-checklist.md)
- [ ] Keep [15-glossary-and-resources](15-glossary-and-resources/) updated with notes and citations

## Topic Definition of Done

A topic file is considered complete when it includes:

1. A plain-language explanation.
2. Why the risk exists and what assets are affected.
3. A realistic application scenario.
4. A safe, minimal demonstration.
5. Mitigations and their limitations.
6. A test plan with expected results.
7. Links to primary references (with version/date).
8. Short interview / review questions.
