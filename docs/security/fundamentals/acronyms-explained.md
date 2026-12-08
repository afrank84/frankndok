---
sidebar_position: 1
---

# Cyber Security Acronyms Explained

Use the [Security+ acronym glossary](../../exams/securityplus/acronyms.md) for quick lookups. The examples below show how several of those terms come up when reading an advisory, securing an account, or investigating an alert.

## CVE — Common Vulnerabilities and Exposures

A CVE ID identifies a specific publicly disclosed vulnerability. Use the same ID to match a vendor advisory with a scanner finding or a vulnerability catalog entry. Check the vendor's affected versions and configurations against your own inventory before opening a remediation ticket. [CVE Program](https://www.cve.org/)

## CVSS — Common Vulnerability Scoring System

CVSS describes the technical severity of a vulnerability on a scale from 0 to 10. The accompanying vector shows which conditions went into the score, such as whether an attacker needs privileges or user interaction. When prioritizing fixes, factor in your own exposure, the importance of the affected system, and evidence of exploitation. [FIRST CVSS specification](https://www.first.org/cvss/v4.0/specification-document)

## CWE — Common Weakness Enumeration

A CWE entry describes a type of weakness that can occur across many products. For example, CWE-787 describes an out-of-bounds write. Multiple CVE records can reference that CWE when they describe individual vulnerabilities with that underlying weakness. [MITRE CWE](https://cwe.mitre.org/)

## KEV — Known Exploited Vulnerabilities

CISA adds a CVE to its KEV catalog when it has evidence of active exploitation and a clear remediation action. If a scanner flags a CVE that appears in KEV, confirm that your installed version is affected and prioritize the fix based on the exposed systems. [CISA KEV catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)

## MFA and SSO — Multifactor Authentication and Single Sign-On

MFA requires proof from different factor types, such as something you know (a password) and something you have (a security key). SSO lets a user sign in through one identity provider and access multiple connected apps. In a workplace, the identity provider can require MFA when an employee signs in through SSO, and the connected apps can rely on that sign-in. [NIST digital identity guidelines](https://pages.nist.gov/800-63-4/)

## EDR and SIEM — Endpoint Detection and Response and Security Information and Event Management

EDR monitors devices such as laptops and servers and can support response actions like isolating a device. A SIEM collects and correlates events from systems across an organization. During an investigation, a SIEM can help connect an endpoint alert to sign-in events, and an analyst can use EDR to review activity on the device and contain it if needed.
