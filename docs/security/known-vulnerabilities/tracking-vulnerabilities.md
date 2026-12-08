---
sidebar_position: 1
---

# Tracking Known Vulnerabilities

Start with an inventory of the products and versions you run. When an advisory arrives, compare its affected versions and configurations with your inventory, then follow the vendor’s update or mitigation guidance. Record the owner, due date, and verification result for each affected system.

## Where to look

- The vendor’s security advisory identifies affected versions, fixed versions, and any product-specific mitigations.
- The National Vulnerability Database (NVD) provides searchable records and may include severity scores and affected-product data. [Search the NVD](https://nvd.nist.gov/vuln/search)
- The Cybersecurity and Infrastructure Security Agency (CISA) maintains the Known Exploited Vulnerabilities (KEV) catalog for vulnerabilities with evidence of exploitation in the wild. Use the catalog’s CSV download to join entries to your inventory or scanner results by CVE ID. [CISA KEV catalog and CSV download](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)

## What to track

A spreadsheet can start with these columns:

| Column | What to record |
| --- | --- |
| CVE ID | The identifier used to correlate the advisory, catalog, and scanner results |
| Product and installed version | The software or dependency and the version you actually run |
| Affected system and owner | Where the product runs and who can apply the fix |
| Exposure and priority | Whether the system is reachable, what it protects, and whether the CVE appears in KEV |
| Remediation and verification | The planned update or mitigation, due date, and evidence that it was applied |

If a vulnerability appears in KEV and affects an internet-facing system you operate, prioritize it using both facts. Confirm applicability in the vendor advisory, then verify the installed version or mitigation after the change.

See the [CVE guide](../fundamentals/cve.md) for reading vulnerability records and the [CVSS guide](../fundamentals/cvss.md) for interpreting severity scores.
