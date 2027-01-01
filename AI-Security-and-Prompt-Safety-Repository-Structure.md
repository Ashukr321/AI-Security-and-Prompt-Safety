# AI Security & Prompt Safety

A practical, end-to-end learning repository for securing LLM-powered applications, AI agents, RAG systems, and production AI services.

## Repository goals

By completing this repository, you should be able to:

- Explain the AI/LLM application threat model and trust boundaries.
- Recognize and mitigate prompt injection, jailbreaks, data leakage, and unsafe tool use.
- Design layered guardrails for inputs, model outputs, retrieval, and tool execution.
- Secure RAG pipelines, vector databases, APIs, agents, and MCP integrations.
- Apply OWASP guidance and test AI applications with repeatable security evaluations.
- Monitor, respond to, and continuously improve production AI security.

> Safety principle: never treat a prompt, model response, retrieved document, or tool result as inherently trusted. Use deterministic application controls for security-critical decisions.

## Suggested repository structure

```text
AI-Security-and-Prompt-Safety/
│
├── README.md
├── ROADMAP.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
├── LICENSE
├── .gitignore
│
├── 00-foundations/
│   ├── 01-what-is-ai-security.md
│   ├── 02-llm-application-architecture.md
│   ├── 03-security-vs-safety-vs-privacy.md
│   ├── 04-threat-modeling-for-ai.md
│   ├── 05-trust-boundaries-and-untrusted-inputs.md
│   ├── 06-assets-threats-and-risk.md
│   └── 07-shared-responsibility-model.md
│
├── 01-prompt-security/
│   ├── 01-system-user-and-developer-messages.md
│   ├── 02-prompt-injection-explained.md
│   ├── 03-direct-prompt-injection.md
│   ├── 04-indirect-prompt-injection.md
│   ├── 05-jailbreaks-and-prompt-manipulation.md
│   ├── 06-instruction-hierarchy-and-conflicts.md
│   ├── 07-prompt-leaking-and-system-prompt-disclosure.md
│   ├── 08-context-and-conversation-attacks.md
│   ├── 09-multimodal-prompt-injection.md
│   └── 10-mitigations-and-limitations.md
│
├── 02-guardrails/
│   ├── 01-what-are-ai-guardrails.md
│   ├── 02-defense-in-depth.md
│   ├── 03-input-guardrails.md
│   ├── 04-output-guardrails.md
│   ├── 05-topic-and-scope-restrictions.md
│   ├── 06-content-safety-and-moderation.md
│   ├── 07-pii-and-sensitive-data-detection.md
│   ├── 08-schema-and-structured-output-validation.md
│   ├── 09-policy-engines-and-rule-based-controls.md
│   ├── 10-human-in-the-loop-and-escalation.md
│   ├── 11-refusal-handling-and-safe-completion.md
│   └── 12-guardrail-bypass-and-failure-modes.md
│
├── 03-owasp-llm-security/
│   ├── README.md
│   ├── 01-prompt-injection.md
│   ├── 02-sensitive-information-disclosure.md
│   ├── 03-supply-chain.md
│   ├── 04-data-and-model-poisoning.md
│   ├── 05-improper-output-handling.md
│   ├── 06-excessive-agency.md
│   ├── 07-system-prompt-leakage.md
│   ├── 08-vector-and-embedding-weaknesses.md
│   ├── 09-misinformation.md
│   └── 10-unbounded-consumption.md
│
├── 04-input-output-security/
│   ├── 01-input-validation.md
│   ├── 02-output-validation.md
│   ├── 03-html-and-markdown-rendering.md
│   ├── 04-xss-and-content-injection.md
│   ├── 05-sql-nosql-and-command-injection.md
│   ├── 06-json-schema-validation.md
│   ├── 07-url-and-file-validation.md
│   ├── 08-rate-limits-and-request-size-limits.md
│   └── 09-safe-error-handling.md
│
├── 05-rag-security/
│   ├── 01-rag-architecture-and-trust-boundaries.md
│   ├── 02-document-ingestion-security.md
│   ├── 03-malicious-document-and-indirect-injection.md
│   ├── 04-tenant-isolation-and-access-control.md
│   ├── 05-vector-database-security.md
│   ├── 06-embedding-and-retrieval-risks.md
│   ├── 07-source-validation-and-provenance.md
│   ├── 08-data-poisoning-and-index-integrity.md
│   ├── 09-permission-aware-retrieval.md
│   └── 10-secure-rag-reference-architecture.md
│
├── 06-ai-agent-security/
│   ├── 01-ai-agent-threat-model.md
│   ├── 02-tool-calling-security.md
│   ├── 03-excessive-agency-and-least-privilege.md
│   ├── 04-tool-allowlists-and-argument-validation.md
│   ├── 05-human-approval-for-sensitive-actions.md
│   ├── 06-agent-memory-security.md
│   ├── 07-agent-to-agent-trust.md
│   ├── 08-browser-and-computer-use-security.md
│   ├── 09-mcp-security-fundamentals.md
│   ├── 10-mcp-authentication-and-authorization.md
│   ├── 11-tool-output-as-untrusted-data.md
│   └── 12-agent-loop-and-resource-limits.md
│
├── 07-identity-api-and-access-control/
│   ├── 01-authentication-vs-authorization.md
│   ├── 02-oauth2-and-oidc-for-ai-apps.md
│   ├── 03-api-keys-and-secret-management.md
│   ├── 04-rbac-and-abac.md
│   ├── 05-user-and-tenant-isolation.md
│   ├── 06-service-to-service-security.md
│   ├── 07-session-and-token-security.md
│   └── 08-audit-trails.md
│
├── 08-data-privacy-and-compliance/
│   ├── 01-data-classification.md
│   ├── 02-pii-and-sensitive-data.md
│   ├── 03-data-minimization-and-retention.md
│   ├── 04-redaction-and-masking.md
│   ├── 05-encryption-in-transit-and-at-rest.md
│   ├── 06-training-data-and-provider-retention.md
│   ├── 07-consent-and-purpose-limitation.md
│   ├── 08-data-residency-and-compliance-overview.md
│   └── 09-secure-deletion-and-backups.md
│
├── 09-model-and-supply-chain-security/
│   ├── 01-model-provenance-and-integrity.md
│   ├── 02-model-and-dataset-supply-chain.md
│   ├── 03-dependency-and-package-security.md
│   ├── 04-model-serving-security.md
│   ├── 05-model-denial-of-service.md
│   ├── 06-model-extraction-and-inference-risks.md
│   ├── 07-quantization-and-artifact-integrity.md
│   └── 08-third-party-provider-risk.md
│
├── 10-red-teaming-and-testing/
│   ├── 01-ai-security-testing-methodology.md
│   ├── 02-abuse-cases-and-test-plans.md
│   ├── 03-prompt-injection-test-cases.md
│   ├── 04-jailbreak-evaluation.md
│   ├── 05-data-leakage-tests.md
│   ├── 06-rag-poisoning-and-retrieval-tests.md
│   ├── 07-tool-abuse-and-agent-tests.md
│   ├── 08-adversarial-and-boundary-tests.md
│   ├── 09-regression-testing.md
│   └── 10-risk-scoring-and-reporting.md
│
├── 11-monitoring-and-incident-response/
│   ├── 01-security-logging.md
│   ├── 02-safe-observability-and-log-redaction.md
│   ├── 03-abuse-and-anomaly-detection.md
│   ├── 04-cost-and-rate-anomaly-alerts.md
│   ├── 05-security-metrics.md
│   ├── 06-incident-response-playbook.md
│   ├── 07-model-provider-outage-and-fallbacks.md
│   └── 08-post-incident-review.md
│
├── 12-secure-architecture/
│   ├── 01-secure-ai-application-reference-architecture.md
│   ├── 02-secure-nextjs-frontend.md
│   ├── 03-secure-nodejs-backend.md
│   ├── 04-api-gateway-and-network-boundaries.md
│   ├── 05-secrets-and-environment-configuration.md
│   ├── 06-container-and-deployment-security.md
│   ├── 07-ci-cd-security.md
│   └── 08-production-readiness-checklist.md
│
├── 13-practical-labs/
│   ├── 01-build-an-input-guardrail/
│   ├── 02-build-an-output-validator/
│   ├── 03-build-a-pii-redaction-service/
│   ├── 04-prompt-injection-safe-chatbot/
│   ├── 05-secure-rag-document-assistant/
│   ├── 06-secure-tool-calling-agent/
│   ├── 07-mcp-server-security-demo/
│   ├── 08-ai-security-test-runner/
│   └── 09-production-security-review/
│
├── 14-checklists-and-templates/
│   ├── ai-threat-model-template.md
│   ├── ai-security-review-checklist.md
│   ├── prompt-injection-checklist.md
│   ├── rag-security-checklist.md
│   ├── agent-security-checklist.md
│   ├── privacy-impact-checklist.md
│   ├── red-team-report-template.md
│   └── incident-response-template.md
│
├── 15-glossary-and-resources/
│   ├── glossary.md
│   ├── standards-and-frameworks.md
│   ├── research-papers.md
│   ├── tools-and-libraries.md
│   └── further-reading.md
│
└── examples/
    ├── threat-models/
    ├── secure-prompts/
    ├── guardrail-policies/
    ├── test-cases/
    └── architecture-diagrams/
```

## Core concepts to understand

### 1. Guardrails

Guardrails are controls that constrain what an AI application accepts, retrieves, generates, or does.

Use multiple independent layers:

1. **Input layer:** validate size, type, format, user permissions, and suspicious content.
2. **Context layer:** label untrusted retrieved content; enforce tenant and document permissions.
3. **Model layer:** provide clear instructions and policy context. Do not rely on prompts as the only security boundary.
4. **Output layer:** validate schemas, moderate content where appropriate, redact sensitive data, and encode output for its destination.
5. **Action layer:** authorize every tool call in application code; use allowlists, least privilege, argument validation, and approval for consequential actions.
6. **Operations layer:** rate-limit, monitor, audit, test, and provide safe failure paths.

A guardrail can reduce risk, but no classifier, prompt, or library guarantees that an LLM cannot be manipulated.

### 2. Prompt injection

Prompt injection happens when untrusted content attempts to influence the model to ignore or override the intended task or instructions.

- **Direct injection:** the user puts malicious instructions in their message.
- **Indirect injection:** malicious instructions appear in a webpage, PDF, email, retrieved document, image, or tool result.
- **Multimodal injection:** instructions are embedded in content such as images or audio.

Important defenses:
- Treat user input and external content as untrusted.
- Separate instructions from data and clearly label untrusted content.
- Do not put secrets in prompts.
- Do not let the model decide its own authorization.
- Validate and authorize tool calls outside the model.
- Test with realistic adversarial inputs and regression suites.

### 3. Tool and agent security

An agent can cause real-world effects through tools. Apply the same controls you would apply to a backend service:

- Give each tool the minimum permissions it needs.
- Use explicit tool allowlists.
- Validate every argument on the server.
- Check the current user's authorization for every action.
- Require confirmation for irreversible or high-impact operations.
- Restrict network destinations, file paths, and execution environments.
- Set timeouts, budgets, iteration limits, and output-size limits.
- Treat tool results as untrusted data.

### 4. RAG security

RAG introduces documents, embeddings, retrieval, and access-control risks.

- Enforce document permissions before returning retrieved chunks.
- Keep tenant boundaries in metadata and database queries.
- Validate file types and parse documents safely.
- Track document source and provenance.
- Protect ingestion and indexing pipelines from poisoning.
- Do not assume retrieved text is safe because it came from your own index.
- Avoid exposing chunks from another user's or tenant's data.

## Recommended hands-on stack

For a JavaScript/TypeScript-focused learning path:

- **Frontend:** Next.js / React
- **Backend:** Node.js with Express or Fastify
- **Validation:** Zod or Joi
- **Authentication:** OAuth 2.0 / OpenID Connect; a trusted identity provider
- **Database:** PostgreSQL
- **Vector search:** pgvector or a managed vector database
- **AI integration:** an LLM provider SDK behind a server-side abstraction
- **Testing:** Vitest or Jest, plus dedicated adversarial test cases
- **Observability:** structured logs, metrics, traces, and redaction
- **Deployment:** Docker, reverse proxy, secret manager, and CI security checks

Use current versions and review each provider's data-handling, retention, and security documentation before sending sensitive data.

## Example secure request flow

```text
Browser / Client
      |
      v
Authentication + Authorization
      |
      v
Request Size / Schema / Rate Validation
      |
      v
Input Safety Checks
      |
      v
Context Builder -----> Permission-aware RAG retrieval
      |                         |
      |                         v
      |                 Untrusted document chunks
      |                         |
      v                         v
        LLM (no direct privileged access)
                    |
                    v
           Output Validation
                    |
          +---------+---------+
          |                   |
          v                   v
     Safe response       Tool request
                              |
                              v
                  Server-side authorization
                              |
                              v
                  Allowlist + argument checks
                              |
                              v
                   Approval if high impact
                              |
                              v
                         Tool execution
                              |
                              v
                    Audit + safe response
```

## Important standards and resources

Use primary sources and record the version/date you studied:

- OWASP Top 10 for LLM Applications: https://genai.owasp.org/llm-top-10/
- OWASP GenAI Security Project: https://genai.owasp.org/
- NIST AI Risk Management Framework: https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI 600-1, Generative AI Profile: https://www.nist.gov/itl/ai-risk-management-framework
- MITRE ATLAS: https://atlas.mitre.org/
- Google Secure AI Framework (SAIF): https://saif.google/
- Model Context Protocol security guidance: https://modelcontextprotocol.io/
- Microsoft guidance on prompt injection: https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/content-filter

OWASP's LLM Top 10 is versioned and may change. Keep the topic mapping aligned with the version you reference rather than assuming the list is permanent.

## Recommended learning order

1. Foundations and threat modeling.
2. Prompt injection, jailbreaks, and instruction conflicts.
3. Guardrails and input/output validation.
4. OWASP LLM risks.
5. RAG security and access control.
6. Agent, tool-calling, and MCP security.
7. Privacy, identity, and supply-chain security.
8. Red teaming and automated regression testing.
9. Monitoring and incident response.
10. Build and review the practical labs.

## Definition of done

For each topic, add:

- A plain-language explanation.
- Why the risk exists and what assets are affected.
- A realistic application scenario.
- A safe, minimal demonstration.
- Mitigations and their limitations.
- A test plan with expected results.
- Links to primary references.
- A short interview / review question section.

## Important lab safety rules

Keep demonstrations in a local, isolated environment using synthetic data and systems you own or are authorized to test. Do not test against third-party services without permission, collect real secrets, or publish working exploit instructions that enable unauthorized access. Focus on understanding the vulnerability, validating defenses, and documenting remediation.
