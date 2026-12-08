---
sidebar_position: 1
sidebar_label: CVE
---

# CVE — Common Vulnerabilities and Exposures

A CVE ID is a shared identifier for a vulnerability. It lets a product vendor, a vulnerability scanner, and your patch tracker refer to the same issue even when each describes it differently. The CVE Program maintains the public list through a network of CVE Numbering Authorities (CNAs), which assign identifiers and publish records.

## How to read a CVE record

A CVE ID has the form `CVE-YYYY-NNNN`, where the numeric suffix has at least four digits. The year generally reflects when the ID was reserved or when the vulnerability became public. Read the record and vendor advisory for publication dates and the affected release history.

- **Status.** A reserved ID may have few public details. A published record provides information for identifying the issue. A rejected record may point to a duplicate or explain why the ID should be retired.
- **Affected products.** Check the product, edition, version range, and any conditions in the vendor advisory. For operating system packages, consult the distribution’s advisory because it may backport a fix while retaining an older upstream version number.
- **References.** Follow the vendor advisory for fixed versions, workarounds, and verification instructions. The [National Vulnerability Database](https://nvd.nist.gov/vuln/search) can provide additional enrichment, including severity information when available.

## How CVE, CVSS, CWE, and KEV fit together

| Term | Question it answers |
| --- | --- |
| CVE | Which specific vulnerability are we discussing? |
| [CVSS](./cvss.md) | How severe is the vulnerability under the conditions in this assessment? |
| CWE | What kind of underlying software or hardware weakness contributed to it? |
| KEV | Does CISA’s Known Exploited Vulnerabilities catalog list this CVE based on evidence of exploitation in the wild? |

## Example of triaging a scanner finding

Suppose a scanner flags a CVE on two Linux servers because both report the same upstream package version. Check each server’s distribution and full package revision. If the first distribution confirms that its installed revision includes a backported fix, record that advisory and revision as evidence. If the second server runs an affected revision, assign the update to its owner and prioritize it using the server’s exposure, the asset’s role, and any evidence of active exploitation.

After the change, verify the installed revision and check whether the scanner still reports the finding. Track the affected systems separately even when they share a CVE ID. [Tracking Known Vulnerabilities](../known-vulnerabilities/tracking-vulnerabilities.md)

[CVE Program](https://www.cve.org/) · [Security+ acronym glossary](../../exams/securityplus/acronyms.md)
