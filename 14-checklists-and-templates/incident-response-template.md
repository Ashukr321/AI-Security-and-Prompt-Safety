# AI Security Incident Response Template

> [Home](../README.md)

- **Incident ID:** _INC-YYYY-NNN_
- **Severity:** _SEV-1 / SEV-2 / SEV-3 / SEV-4_
- **Status:** _Triaging / Contained / Eradicated / Resolved_
- **Incident Commander:** _Name_
- **Detected At / Resolved At:** _Timestamps (UTC)_

## 1. Summary

_Concise description of what happened, which AI service/feature was impacted, and current customer impact._

## 2. Timeline

| Timestamp (UTC) | Event | Actor / System |
| --- | --- | --- |
| | Alert triggered / report received | |
| | Containment applied | |

## 3. Containment & Immediate Actions

- [ ] Disable affected tool/agent action or revert prompt/model change.
- [ ] Revoke or rotate any potentially exposed credentials/API keys.
- [ ] Tighten rate limits, budgets, or allowlists.
- [ ] Preserve relevant redacted logs and audit trails for investigation.

## 4. Root Cause & Impact Assessment

- **Root cause:** _Technical and process factors_
- **Data / users affected:** _Scope and whether privacy/legal notification is required_

## 5. Recovery & Follow-Up Actions

- [ ] Fix deployed and verified with regression tests.
- [ ] Monitoring/alerting updated to detect recurrence.
- [ ] Post-incident review scheduled and lessons learned shared.
