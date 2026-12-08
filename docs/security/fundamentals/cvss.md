---
sidebar_position: 2
sidebar_label: CVSS
---

# CVSS — Common Vulnerability Scoring System

CVSS describes the severity of a vulnerability on a 0–10 scale. A complete assessment includes a version and a **vector**, a compact list of the metric choices behind the score. When two advisories show different scores for the same [CVE](./cve.md), compare their CVSS versions, vectors, and assumptions.

## What CVSS 4.0 measures

| Metric group | What it describes |
| --- | --- |
| Base | Characteristics of the vulnerability, including the required access, privileges, user interaction, and potential impacts on the vulnerable system and subsequent systems. |
| Threat | Exploit maturity, which can change as more evidence becomes available. |
| Environmental | Factors specific to a deployment, such as security requirements and modified metrics reflecting its controls or configuration. |
| Supplemental | Additional context, such as recovery and provider urgency. These metrics do not affect the numerical score. |

You may see **CVSS-B** for a Base score or **CVSS-BTE** for a score that incorporates Base, Threat, and Environmental metrics. CVSS 3.1 uses a different model, so record the version alongside the score.

## Reading the vector

A CVSS 4.0 vector begins with `CVSS:4.0/`. Its entries are separated by slashes. For example, `AV:N` means the attack vector is network, and `PR:N` means the attacker needs no privileges on the vulnerable system before an attack. `UI:N` means no user interaction is required. These entries describe just part of the Base metric group. Review the complete vector, including the impact metrics, to understand what drove the score.

## Example of using a score to plan remediation

Suppose an advisory gives an internal application a Base score of 9.8 and an internet-facing service a Base score of 7.5. Your team may patch the internet-facing service first if the affected version is exposed and the vulnerability is being actively exploited. Record the reasoning for both systems, including the controls that restrict access to the internal application and its planned patch date.

A triage record should include the scoring source, version, vector, deployment exposure, business impact, and remediation owner. Check the vendor advisory for applicability and CISA’s catalog for evidence of known exploitation. [Tracking Known Vulnerabilities](../known-vulnerabilities/tracking-vulnerabilities.md)

[FIRST CVSS 4.0 specification](https://www.first.org/cvss/v4.0/specification-document) · [Security+ acronym glossary](../../exams/securityplus/acronyms.md)
