---
sidebar_position: 3
sidebar_label: MFA
---

# MFA — Multifactor Authentication

Multifactor authentication verifies a sign-in using at least two different types of evidence. For example, a password and a hardware security key combine something you know with something you have. A password and a separate memorized PIN are both knowledge factors.

## The three factor types

| Factor | What the user demonstrates | Examples |
| --- | --- | --- |
| Knowledge | Something they know | Password or PIN |
| Possession | Something they control | Security key or a device holding an authenticator secret |
| Inherence | Something they are | Fingerprint or face recognition used to activate an authenticator |

A single authenticator can combine factors. For example, a security key can require a local PIN before it signs a challenge. The service verifies the cryptographic proof while the authenticator handles the PIN.

## Compare common methods

- **SMS codes** demonstrate access to a phone number. They are exposed to risks such as SIM swaps and can be entered into a fraudulent sign-in page.
- **Authenticator app codes** change periodically and work without cellular service. A user can still be tricked into submitting a current code to a fraudulent page.
- **Push approvals** ask a user to approve a sign-in on an enrolled device. Number matching gives the user more context and helps prevent blind approvals.
- **Passkeys and FIDO2 security keys** use public-key cryptography. The authenticator signs a challenge for the registered service, which makes properly configured WebAuthn authentication resistant to phishing. With user verification enabled, a PIN or biometric can unlock the credential locally.

## Example of deploying MFA with single sign-on

A company can require MFA at its identity provider so the same sign-in policy applies to connected apps. Start with administrators and other privileged users, provide an approved backup method, and test access to a representative app. Check that legacy sign-in methods and recovery processes enforce the intended policy as well. Otherwise, they can give users a path into the account with less assurance than the primary sign-in.

If an employee loses a device, use the approved recovery process to verify their identity, revoke the missing authenticator, and enroll a replacement. Review sign-in activity and revoke active sessions if compromise is suspected. Periodically test recovery so it works without relying on the lost device.

[NIST Digital Identity Guidelines for authentication](https://pages.nist.gov/800-63-4/sp800-63b.html) · [Security+ acronym glossary](../../exams/securityplus/acronyms.md)
