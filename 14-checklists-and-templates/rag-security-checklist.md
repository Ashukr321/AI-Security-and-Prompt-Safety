# RAG Security Checklist

> [Home](../README.md)

- [ ] Uploaded/ingested files are validated for type, size, and safe parsing.
- [ ] Document source, owner, timestamp, and provenance metadata are recorded.
- [ ] Tenant ID and access-control metadata are stored with every chunk and embedding.
- [ ] Authorization filters are applied inside the retrieval query *before* chunks reach the model.
- [ ] Cross-tenant retrieval isolation is verified by automated tests.
- [ ] Vector database access requires strong authentication and least-privilege credentials.
- [ ] Ingestion pipeline protects against unauthorized writes and index poisoning.
- [ ] Document deletions/permission revocations propagate to the vector index and caches.
- [ ] Retrieved content is clearly delimited as untrusted data in the prompt context.
