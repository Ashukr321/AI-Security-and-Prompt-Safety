# AI Security & Prompt Safety

A practical, end-to-end learning repository for securing LLM-powered applications, AI agents, RAG systems, and production AI services.

> **Safety principle:** Never treat a prompt, model response, retrieved document, or tool result as inherently trusted. Use deterministic application controls for security-critical decisions.

## Repository Goals

By completing this repository, you should be able to:

- Explain the AI/LLM application threat model and trust boundaries.
- Recognize and mitigate prompt injection, jailbreaks, data leakage, and unsafe tool use.
- Design layered guardrails for inputs, model outputs, retrieval, and tool execution.
- Secure RAG pipelines, vector databases, APIs, agents, and MCP integrations.
- Apply OWASP guidance and test AI applications with repeatable security evaluations.
- Monitor, respond to, and continuously improve production AI security.

## Repository Contents

| Section | Focus |
| --- | --- |
| [00-foundations](00-foundations/) | AI security basics, architecture, threat modeling, trust boundaries, shared responsibility |
| [01-prompt-security](01-prompt-security/) | Direct, indirect, and multimodal prompt injection, jailbreaks, instruction hierarchy, leaking |
| [02-guardrails](02-guardrails/) | Defense in depth, input/output guardrails, PII detection, policy engines, HITL, failure modes |
| [03-owasp-llm-security](03-owasp-llm-security/README.md) | OWASP Top 10 for LLM Applications walkthrough |
| [04-input-output-security](04-input-output-security/) | Validation, rendering, XSS, injection, schemas, URLs/files, limits, safe errors |
| [05-rag-security](05-rag-security/) | Ingestion, indirect injection, tenant isolation, vector DB security, permission-aware retrieval |
| [06-ai-agent-security](06-ai-agent-security/) | Agent threat model, tool calling, excessive agency, memory, MCP security, loop limits |
| [07-identity-api-and-access-control](07-identity-api-and-access-control/) | AuthN/AuthZ, OAuth 2.0/OIDC, secrets, RBAC/ABAC, tenant isolation, audit trails |
| [08-data-privacy-and-compliance](08-data-privacy-and-compliance/) | Data classification, PII, minimization, redaction, encryption, retention, compliance |
| [09-model-and-supply-chain-security](09-model-and-supply-chain-security/) | Provenance, supply chain, serving, DoS, extraction, quantization, provider risk |
| [10-red-teaming-and-testing](10-red-teaming-and-testing/) | Methodology, abuse cases, adversarial tests, regression suites, risk scoring |
| [11-monitoring-and-incident-response](11-monitoring-and-incident-response/) | Security logging, redaction, anomaly detection, metrics, playbooks, post-incident review |
| [12-secure-architecture](12-secure-architecture/) | Reference architecture, Next.js/Node.js, API gateways, secrets, containers, CI/CD |
| [13-practical-labs](13-practical-labs/) | Hands-on labs from input guardrails to full security reviews |
| [14-checklists-and-templates](14-checklists-and-templates/) | Reusable threat model, review, RAG, agent, privacy, red-team, and IR templates |
| [15-glossary-and-resources](15-glossary-and-resources/) | Glossary, standards, research papers, tools, and further reading |
| [examples](examples/) | Threat models, secure prompts, guardrail policies, test cases, architecture diagrams |

## Curriculum Map

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="diagrams/svg/sections-mind-map-dark.svg" />
  <img src="diagrams/svg/sections-mind-map-light.svg" alt="AI Security & Prompt Safety Curriculum Map" width="100%" />
</picture>

*(The interactive clickable version is embedded on the docs website home page.)*

## Example Secure Request Flow

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="diagrams/svg/secure-request-flow-dark.svg" />
  <img src="diagrams/svg/secure-request-flow-light.svg" alt="Example Secure Request Flow" width="100%" />
</picture>

<details>
<summary>Text version</summary>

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

</details>

## Recommended Learning Order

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

See [ROADMAP.md](ROADMAP.md) for the full structured plan and progress checklist.

## Recommended Hands-On Stack

For a JavaScript/TypeScript-focused learning path:

- **Frontend:** Next.js / React
- **Backend:** Node.js with Express or Fastify
- **Validation:** Zod or Joi
- **Authentication:** OAuth 2.0 / OpenID Connect with a trusted identity provider
- **Database:** PostgreSQL
- **Vector search:** pgvector or a managed vector database
- **AI integration:** An LLM provider SDK behind a server-side abstraction
- **Testing:** Vitest or Jest, plus dedicated adversarial test cases
- **Observability:** Structured logs, metrics, traces, and redaction
- **Deployment:** Docker, reverse proxy, secret manager, and CI security checks

Use current versions and review each provider's data-handling, retention, and security documentation before sending sensitive data.

## Core Standards and Primary References

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [OWASP GenAI Security Project](https://genai.owasp.org/)
- [NIST AI Risk Management Framework & AI 600-1](https://www.nist.gov/itl/ai-risk-management-framework)
- [MITRE ATLAS](https://atlas.mitre.org/)
- [Google Secure AI Framework (SAIF)](https://saif.google/)
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)
- [Microsoft Azure AI Content Safety & Prompt Injection Guidance](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/content-filter)

Always record the version and date of any standard you reference.

## Lab Safety Rules

Keep demonstrations in a local, isolated environment using synthetic data and systems you own or are authorized to test. Do not test against third-party services without permission, collect real secrets, or publish working exploit instructions that enable unauthorized access. Focus on understanding the vulnerability, validating defenses, and documenting remediation.

## Credits & License

- Diagrams generated with [Archify](https://github.com/tt-a1i/archify) (see [diagrams/ARCHIFY-LICENSE](diagrams/ARCHIFY-LICENSE) and [diagrams/ARCHIFY-NOTICE](diagrams/ARCHIFY-NOTICE)).
- See [CONTRIBUTING.md](CONTRIBUTING.md) for topic structure and the Definition of Done.
- See [SECURITY.md](SECURITY.md) for security policy and reporting guidelines.
- See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community expectations.
- Licensed under the [MIT License](LICENSE).
