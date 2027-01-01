# Prompt Injection Checklist

> [Home](../README.md)

- [ ] System/developer instructions are clearly separated from user and external data.
- [ ] Retrieved documents, emails, web content, and tool outputs are explicitly labeled as untrusted data.
- [ ] No secrets, credentials, or privileged tokens appear in prompts or context.
- [ ] The model never makes authorization decisions for itself.
- [ ] All downstream tool calls and data accesses are validated deterministically in backend code.
- [ ] Output encoding/sanitization prevents rendered Markdown/HTML links or images from exfiltrating data.
- [ ] Multimodal inputs (images, audio, PDFs) are included in injection review and testing.
- [ ] Direct and indirect prompt-injection regression tests run against every prompt or model change.
- [ ] Known limitations of prompt-based defenses and classifiers are documented.
