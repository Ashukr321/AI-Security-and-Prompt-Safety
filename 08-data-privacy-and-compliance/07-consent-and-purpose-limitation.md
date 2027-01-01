# Consent and Purpose Limitation

> Section: **Data Privacy & Compliance** | Status: Draft template
>
> [Home](../README.md) | [Previous](06-training-data-and-provider-retention.md) | [Next](08-data-residency-and-compliance-overview.md)

## Plain-Language Explanation

_Summarize this concept or risk clearly without unnecessary jargon._

## Why the Risk Exists & Assets Affected

- **Root cause:** _Why does this happen in LLM/AI applications?_
- **Affected assets:** _Data, prompts, tools, user accounts, availability, cost, or trust._
- **Trust boundary crossed:** _Where untrusted input meets privileged context or actions._

## Realistic Application Scenario

_Describe a concrete scenario in an LLM chatbot, RAG pipeline, API, or agent application._

## Safe, Minimal Demonstration

> Use synthetic data only in a local, isolated environment you own or are authorized to test.

_Include a minimal, safe example illustrating the concept and how deterministic controls respond._

## Mitigations and Limitations

### Layered Mitigations

- **Input / Context layer:** _TODO_
- **Model layer:** _TODO_
- **Output / Action layer:** _TODO_
- **Operations layer:** _TODO_

### Limitations

_Document what these mitigations cannot guarantee on their own._

## Test Plan & Expected Results

| Test Case | Input / Condition | Expected Result | Status |
| --- | --- | --- | --- |
| Baseline valid case | _Normal authorized request_ | _Succeeds as intended_ | [ ] |
| Boundary / abuse case | _Synthetic adversarial input_ | _Blocked, sanitized, or safely handled_ | [ ] |
| Failure / fallback case | _Control timeout or error_ | _Fails closed without leaking sensitive info_ | [ ] |

## Primary References

_Record the version and date checked when adding references._

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [MITRE ATLAS](https://atlas.mitre.org/)

## Interview & Review Questions

1. _What is the core risk or concept covered here?_
2. _Why is a prompt-only control insufficient to solve this problem?_
3. _How would you test and monitor this control in production?_
