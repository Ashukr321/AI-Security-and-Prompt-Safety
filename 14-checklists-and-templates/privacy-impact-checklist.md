# Privacy Impact Checklist

> [Home](../README.md)

- [ ] Data sent to the application and model provider is classified (Public/Internal/Confidential/Restricted).
- [ ] Data minimization is applied — unnecessary PII and sensitive fields are stripped before inference.
- [ ] Redaction/masking is applied to prompts, contexts, outputs, and observability logs as required.
- [ ] Provider data retention, training usage, sub-processors, and zero-data-retention options are reviewed.
- [ ] Encryption in transit (TLS) and at rest is enabled for databases, vector stores, and backups.
- [ ] User consent, purpose limitation, and applicable regulatory requirements (e.g., GDPR/CCPA) are documented.
- [ ] Data residency requirements match the chosen hosting region and provider endpoints.
- [ ] Secure deletion workflows remove user data from primary DBs, vector indexes, caches, and logs per policy.
