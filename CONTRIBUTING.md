# Contributing

Thank you for contributing to **AI Security & Prompt Safety**! Contributions should make complex AI security concepts clear, accurate, safe, and practical.

## Definition of Done for Topic Guides

Every topic markdown file should cover:

1. **Plain-language explanation** — what the concept or risk is, without unnecessary jargon.
2. **Why the risk exists & assets affected** — root causes and security impact.
3. **Realistic application scenario** — how it appears in a real LLM/RAG/agent app.
4. **Safe, minimal demonstration** — synthetic data only, local/isolated context.
5. **Mitigations and limitations** — layered defenses and what they *cannot* guarantee.
6. **Test plan with expected results** — repeatable checks and pass/fail criteria.
7. **Primary references** — authoritative sources with the version or access date noted.
8. **Interview / review questions** — short self-check prompts.

## Safety Guidelines

- Use only synthetic data and local/isolated environments in examples and labs.
- Never include real API keys, tokens, credentials, PII, or private URLs.
- Do not include instructions for attacking third-party services or exploiting unauthorized systems.
- Keep demonstrations minimal and focused on understanding risks and verifying defenses.

## Style and Structure

- Follow the numbered directory and file naming convention (`NN-kebab-case.md`).
- Use relative markdown links between repository files.
- Keep standards references versioned (e.g., note the OWASP LLM Top 10 edition and date).
- Prefer concrete, actionable recommendations over vague guidance.

## Submitting Changes

1. Create a branch for your topic, lab, or fix.
2. Make sure all markdown links resolve and no secrets or temporary files are staged.
3. Open a pull request summarizing what was added or updated and which references were verified.
