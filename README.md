---
title: "Security & Identity Diagram Repository"
creation: 2026-07-25
lastUpdate: 2026-07-25
reviewed: false
deprecated: false
---

# Security & Identity Diagram Repository

A holistic, cross-referenced library of security and identity flows drawn in
[Mermaid](https://mermaid.js.org/) so they render inline on GitHub. It aims to be a catalog
of **every option** for authentication, authorization, identity lifecycle, and the
surrounding infrastructure — including deprecated mechanisms, kept and clearly marked.

**Browse it as a site:** [ginoclement.com/diagrams](https://ginoclement.com/diagrams/) — searchable,
with a learning path and interactive explorer.

Most flows are captured three ways — **sequence** (message exchange), **swimlane**
(responsibilities per actor), and **flowchart** (decision and error logic). Decision guides
pair a **decision-tree flowchart** with a **comparison table**.

**New here?** Start with the [Learning Path](LEARNING-PATH.md). See also the
[Glossary](GLOSSARY.md), [Conventions](CONVENTIONS.md), [Deprecated & legacy](DEPRECATED.md),
[History & timeline](HISTORY.md), [Vulnerabilities & implementation challenges](VULNERABILITIES.md),
[Review status](STATUS.md), and [how to contribute](CONTRIBUTING.md).

Each diagram README carries a **Status**: ✅ Current · 🟡 Legacy · ⛔ Deprecated · 🔵 Emerging.

## Domains

| Domain | Focus |
|---|---|
| [authentication](authentication/) | How a principal proves identity — SAML, OIDC, Kerberos, tokenless, adaptive |
| [authorization](authorization/) | Deciding what a principal may do — RBAC, ABAC, ReBAC, PBAC, XACML |
| [identity-lifecycle](identity-lifecycle/) | Managing identities over time — JML, enrollment, passwords, directory sync |
| [privileged-access](privileged-access/) | PAM/PIM — vaulting, JIT elevation, break-glass, bastion |
| [workload-identity](workload-identity/) | Non-human / workload identity — SPIFFE, federation, k8s tokens |
| [platforms](platforms/) | Vendor & cloud implementations — Entra/AWS/GCP, Okta/Auth0/ForgeRock/PocketID |
| [infrastructure](infrastructure/) | Supporting systems — reference architecture, network security, CI/CD |
| [threat-defense](threat-defense/) | Attack-and-defense pairs mapped to the flows they abuse |
| [reference](reference/) | Cross-cutting reference — personas and decision guides |

## Index

### authentication

How a principal proves identity — SAML, OIDC, Kerberos, tokenless, adaptive.

- **adaptive-access**
  - [Continuous Access Evaluation (CAE)](authentication/adaptive-access/continuous-access-evaluation/README.md)
  - [Device Posture Conditional Access](authentication/adaptive-access/device-posture-conditional-access/README.md)
  - [Impossible Travel / Anomalous Session Detection](authentication/adaptive-access/impossible-travel-anomaly/README.md)
  - [MFA Fatigue (Push Bombing) and Number Matching](authentication/adaptive-access/mfa-fatigue-number-matching/README.md)
  - [Risk-Based Adaptive Authentication](authentication/adaptive-access/risk-based-adaptive-authentication/README.md)
  - [Step-Up Authentication](authentication/adaptive-access/step-up-authentication/README.md)
- **kerberos**
  - [Kerberos AP Exchange (AP-REQ / AP-REP)](authentication/kerberos/ap-exchange/README.md)
  - [Kerberos AS Exchange (AS-REQ / AS-REP)](authentication/kerberos/as-exchange/README.md)
  - [Kerberos Constrained Delegation — S4U2Self and S4U2Proxy](authentication/kerberos/constrained-delegation/README.md)
  - [Kerberos Cross-Realm Authentication](authentication/kerberos/cross-realm/README.md)
  - [PKINIT (Certificate / Smart-Card Initial Authentication)](authentication/kerberos/pkinit/README.md)
  - [Resource-Based Constrained Delegation (RBCD)](authentication/kerberos/resource-based-constrained-delegation/README.md)
  - [SPNEGO over HTTP (HTTP Negotiate)](authentication/kerberos/spnego-http/README.md)
  - [Kerberos TGS Exchange (TGS-REQ / TGS-REP)](authentication/kerberos/tgs-exchange/README.md)
  - [Kerberos Unconstrained Delegation](authentication/kerberos/unconstrained-delegation/README.md)
- **oidc**
  - [OIDC Authorization Code Flow (Confidential Client)](authentication/oidc/authorization-code/README.md)
  - [OIDC Authorization Code Flow with PKCE (Public Client)](authentication/oidc/authorization-code-pkce/README.md)
  - [Back-Channel Logout](authentication/oidc/back-channel-logout/README.md)
  - [CIBA — Client-Initiated Backchannel Authentication](authentication/oidc/ciba/README.md)
  - [OAuth 2.0 Client Credentials Grant (Machine-to-Machine)](authentication/oidc/client-credentials/README.md)
  - [Device Authorization Grant (RFC 8628)](authentication/oidc/device-authorization/README.md)
  - [DPoP — Demonstrating Proof of Possession (RFC 9449)](authentication/oidc/dpop/README.md)
  - [OAuth 2.0 Dynamic Client Registration (RFC 7591 / RFC 7592)](authentication/oidc/dynamic-client-registration/README.md)
  - [Front-Channel Logout](authentication/oidc/front-channel-logout/README.md)
  - [OIDC Hybrid Flow (response_type=code id_token)](authentication/oidc/hybrid/README.md)
  - [OIDC Implicit Flow (Legacy — Deprecated)](authentication/oidc/implicit/README.md)
  - [JWT-Secured Authorization Request (JAR, RFC 9101) and Response Mode (JARM)](authentication/oidc/jar-jarm/README.md)
  - [OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens (RFC 8705)](authentication/oidc/mtls-bound-tokens/README.md)
  - [Pushed Authorization Requests (PAR, RFC 9126)](authentication/oidc/pushed-authorization-requests/README.md)
  - [OAuth 2.0 / OIDC Refresh Token Grant](authentication/oidc/refresh-token/README.md)
  - [Resource Owner Password Credentials (ROPC) Grant](authentication/oidc/resource-owner-password-credentials/README.md)
  - [Rich Authorization Requests (RAR, RFC 9396)](authentication/oidc/rich-authorization-requests/README.md)
  - [RP-Initiated Logout](authentication/oidc/rp-initiated-logout/README.md)
  - [OpenID Connect Session Management 1.0](authentication/oidc/session-management/README.md)
  - [OAuth 2.0 Token Exchange (RFC 8693)](authentication/oidc/token-exchange/README.md)
  - [OAuth 2.0 Token Introspection (RFC 7662)](authentication/oidc/token-introspection/README.md)
  - [OAuth 2.0 Token Revocation (RFC 7009)](authentication/oidc/token-revocation/README.md)
- **saml**
  - [HTTP-Artifact Binding](authentication/saml/artifact-binding/README.md)
  - [Enhanced Client or Proxy (ECP) Profile](authentication/saml/ecp/README.md)
  - [IdP-Initiated Web Browser SSO](authentication/saml/idp-initiated-sso/README.md)
  - [Single Logout — IdP-Initiated](authentication/saml/slo-idp-initiated/README.md)
  - [Single Logout — SP-Initiated](authentication/saml/slo-sp-initiated/README.md)
  - [SP-Initiated Web Browser SSO](authentication/saml/sp-initiated-sso/README.md)
- **tokenless**
  - [Header-Based SSO (Proxy-Injected Identity Headers)](authentication/tokenless/header-based-sso/README.md)
  - [HTTP Basic Authentication](authentication/tokenless/http-basic-auth/README.md)
  - [IP Allowlist / Network-Location Authentication](authentication/tokenless/ip-allowlist-network-auth/README.md)
  - [Magic Link (Passwordless Email Login)](authentication/tokenless/magic-link/README.md)
  - [Mutual TLS (mTLS) Client-Certificate Authentication](authentication/tokenless/mutual-tls/README.md)
  - [Session Cookie Authentication](authentication/tokenless/session-cookie/README.md)
  - [WebAuthn / Passkey Authentication Ceremony](authentication/tokenless/webauthn-passkey-authentication/README.md)

### authorization

Deciding what a principal may do — RBAC, ABAC, ReBAC, PBAC, XACML.

- [Attribute-Based Access Control (ABAC)](authorization/abac/README.md)
- [OAuth Consent as an Authorization Mechanism](authorization/oauth-consent-authorization/README.md)
- [Policy-Based Access Control with an External Policy Engine (OPA / Cedar)](authorization/pbac-policy-engine/README.md)
- [Policy Decision and Enforcement (PEP / PDP / PIP / PAP)](authorization/policy-decision-enforcement/README.md)
- [Role-Based Access Control (RBAC)](authorization/rbac/README.md)
- [Relationship-Based Access Control (ReBAC) — Google Zanzibar Model](authorization/rebac-zanzibar/README.md)
- [Scopes, Claims, and Entitlements](authorization/scopes-claims-entitlements/README.md)
- [XACML — PDP / PEP Reference Architecture](authorization/xacml-pdp-pep/README.md)

### identity-lifecycle

Managing identities over time — JML, enrollment, passwords, directory sync.

- **directory-and-sync**
  - [Active Directory Interactive Logon](identity-lifecycle/directory-and-sync/active-directory-logon/README.md)
  - [Federated vs Managed Authentication](identity-lifecycle/directory-and-sync/federated-vs-managed-auth/README.md)
  - [Group Membership Sync](identity-lifecycle/directory-and-sync/group-membership-sync/README.md)
  - [HR-Driven Inbound Provisioning](identity-lifecycle/directory-and-sync/hr-driven-inbound-provisioning/README.md)
  - [LDAP Bind Authentication](identity-lifecycle/directory-and-sync/ldap-bind-authentication/README.md)
  - [Pass-Through Authentication (PTA)](identity-lifecycle/directory-and-sync/pass-through-authentication/README.md)
  - [Password Hash Synchronization (PHS)](identity-lifecycle/directory-and-sync/password-hash-sync/README.md)
- **enrollment-and-update**
  - [Certificate Enrollment (SCEP and EST)](identity-lifecycle/enrollment-and-update/certificate-enrollment-scep-est/README.md)
  - [Device Enrollment (MDM / UEM)](identity-lifecycle/enrollment-and-update/device-enrollment-mdm/README.md)
  - [Email / Phone Verification (Contact-Channel Verification)](identity-lifecycle/enrollment-and-update/email-phone-verification/README.md)
  - [FIDO2 / Passkey Registration Ceremony](identity-lifecycle/enrollment-and-update/fido2-passkey-registration/README.md)
  - [MFA Enrollment (Registering a New Authentication Factor)](identity-lifecycle/enrollment-and-update/mfa-enrollment/README.md)
  - [Profile Attribute Update (Self-Service)](identity-lifecycle/enrollment-and-update/profile-attribute-update/README.md)
- **password-management**
  - [Account Unlock](identity-lifecycle/password-management/account-unlock/README.md)
  - [Admin-Initiated Password Reset](identity-lifecycle/password-management/admin-initiated-reset/README.md)
  - [Breached Password Detection](identity-lifecycle/password-management/breached-password-detection/README.md)
  - [Authenticated Password Change](identity-lifecycle/password-management/password-change-authenticated/README.md)
  - [Password Expiry and Rotation](identity-lifecycle/password-management/password-expiry-rotation/README.md)
  - [Self-Service Password Reset (SSPR)](identity-lifecycle/password-management/self-service-reset/README.md)
- **user-lifecycle**
  - [Access Review & Certification](identity-lifecycle/user-lifecycle/access-review-certification/README.md)
  - [JML Orchestration — Lifecycle Overview](identity-lifecycle/user-lifecycle/jml-orchestration/README.md)
  - [Joiner — Onboarding & Birthright Provisioning](identity-lifecycle/user-lifecycle/joiner-onboarding/README.md)
  - [Leaver — Offboarding & Deprovisioning](identity-lifecycle/user-lifecycle/leaver-offboarding/README.md)
  - [Mover — Role Change & Access Re-evaluation](identity-lifecycle/user-lifecycle/mover-role-change/README.md)
  - [SCIM 2.0 Provisioning](identity-lifecycle/user-lifecycle/scim-provisioning/README.md)

### privileged-access

PAM/PIM — vaulting, JIT elevation, break-glass, bastion.

- [Break-Glass Emergency Access](privileged-access/break-glass-emergency-access/README.md)
- [Credential Vault Check-Out / Check-In](privileged-access/credential-vault-checkout/README.md)
- [Just-In-Time Privilege Elevation](privileged-access/jit-privilege-elevation/README.md)
- [Secrets Broker with Dynamic Credentials](privileged-access/secrets-broker-dynamic-credentials/README.md)
- [Privileged Session Recording and Monitoring](privileged-access/session-recording-monitoring/README.md)
- [SSH Bastion / Jump Host with Short-Lived Certificates](privileged-access/ssh-bastion-jump-host/README.md)

### workload-identity

Non-human / workload identity — SPIFFE, federation, k8s tokens.

- [Kubernetes Projected ServiceAccount Token](workload-identity/kubernetes-serviceaccount-token/README.md)
- [Mutual TLS Identity Bootstrap](workload-identity/mutual-tls-bootstrap/README.md)
- [Secretless Instance Identity (IMDS / Metadata Server)](workload-identity/secretless-instance-identity/README.md)
- [Service-Account Key Lifecycle](workload-identity/service-account-key-lifecycle/README.md)
- [SPIFFE Identity Issuance with SPIRE](workload-identity/spiffe-spire-issuance/README.md)
- [Workload Identity Federation (Generic Pattern)](workload-identity/workload-identity-federation-generic/README.md)

### platforms

Vendor & cloud implementations — Entra/AWS/GCP, Okta/Auth0/ForgeRock/PocketID.

- **cloud-iam**
  - [AssumeRoleWithSAML (Enterprise SAML to AWS)](platforms/cloud-iam/aws/assumerole-saml/README.md)
  - [AssumeRoleWithWebIdentity (OIDC Federation)](platforms/cloud-iam/aws/assumerole-web-identity-oidc/README.md)
  - [Amazon Cognito Identity Pool (AWS Credentials Exchange)](platforms/cloud-iam/aws/cognito-identity-pool/README.md)
  - [Amazon Cognito User Pool Sign-In](platforms/cloud-iam/aws/cognito-user-pool/README.md)
  - [AWS Cross-Account Role Assumption](platforms/cloud-iam/aws/cross-account-role-assumption/README.md)
  - [AWS IAM Identity Center SSO (formerly AWS SSO)](platforms/cloud-iam/aws/iam-identity-center-sso/README.md)
  - [EC2 Instance Credentials via IMDSv2](platforms/cloud-iam/aws/imdsv2-instance-credentials/README.md)
  - [IRSA — IAM Roles for Service Accounts (EKS)](platforms/cloud-iam/aws/irsa-eks/README.md)
  - [AWS Signature Version 4 (SigV4) Request Signing](platforms/cloud-iam/aws/sigv4-request-signing/README.md)
  - [AWS STS AssumeRole](platforms/cloud-iam/aws/sts-assumerole/README.md)
  - [B2B Guest Invitation and Redemption (Entra External ID)](platforms/cloud-iam/entra/b2b-external-id-invitation/README.md)
  - [Conditional Access Policy Evaluation](platforms/cloud-iam/entra/conditional-access-evaluation/README.md)
  - [Continuous Access Evaluation (CAE)](platforms/cloud-iam/entra/continuous-access-evaluation/README.md)
  - [Device Join and Registration (Entra Join / Hybrid Join / Registered)](platforms/cloud-iam/entra/device-join-registration/README.md)
  - [Entra Hybrid Identity Sync (PHS vs PTA vs Federation)](platforms/cloud-iam/entra/hybrid-identity-sync/README.md)
  - [Azure Managed Identity via IMDS](platforms/cloud-iam/entra/managed-identity-imds/README.md)
  - [PIM Just-in-Time Role Elevation](platforms/cloud-iam/entra/pim-jit-elevation/README.md)
  - [Primary Refresh Token (PRT)](platforms/cloud-iam/entra/primary-refresh-token/README.md)
  - [Windows Hello for Business (WHfB)](platforms/cloud-iam/entra/windows-hello-for-business/README.md)
  - [Entra Workload Identity Federation](platforms/cloud-iam/entra/workload-identity-federation/README.md)
  - [Application Default Credentials (ADC)](platforms/cloud-iam/gcp/application-default-credentials/README.md)
  - [GKE Workload Identity](platforms/cloud-iam/gcp/gke-workload-identity/README.md)
  - [GCP IAM Allow-Policy Evaluation](platforms/cloud-iam/gcp/iam-policy-evaluation/README.md)
  - [Identity-Aware Proxy (IAP)](platforms/cloud-iam/gcp/identity-aware-proxy/README.md)
  - [3-Legged OAuth to Google APIs](platforms/cloud-iam/gcp/oauth-google-apis/README.md)
  - [Service Account Impersonation](platforms/cloud-iam/gcp/service-account-impersonation/README.md)
  - [Workload Identity Federation](platforms/cloud-iam/gcp/workload-identity-federation/README.md)
- **platform-specific**
  - [Auth0 Organizations — B2B Invitation & Org-Context Login](platforms/platform-specific/auth0-organizations-invitation/README.md)
  - [Auth0 Universal Login + Actions (Post-Login Pipeline)](platforms/platform-specific/auth0-universal-login-actions/README.md)
  - [ForgeRock / PingAM Authentication Journeys (Trees)](platforms/platform-specific/forgerock-authentication-journey/README.md)
  - [ForgeRock IDM — Sync & Reconciliation](platforms/platform-specific/forgerock-idm-sync-reconciliation/README.md)
  - [Okta FastPass — Device-Bound Passwordless Authentication](platforms/platform-specific/okta-fastpass-passwordless/README.md)
  - [Okta Identity Engine (OIE) Policy-Driven Sign-In](platforms/platform-specific/okta-identity-engine-signin/README.md)
  - [Okta Inline Hooks — Synchronous External Callouts](platforms/platform-specific/okta-inline-hooks/README.md)
  - [PocketID — Passkey-Only OIDC Provider](platforms/platform-specific/pocketid-passkey-oidc/README.md)

### infrastructure

Supporting systems — reference architecture, network security, CI/CD.

- **architecture**
  - [API Gateway Authentication & Authorization (BFF Pattern)](infrastructure/architecture/api-gateway-authn-authz/README.md)
  - [Enterprise Identity Environment](infrastructure/architecture/enterprise-identity-environment/README.md)
  - [Federation Topology (Identity Broker / Hub-and-Spoke)](infrastructure/architecture/federation-topology/README.md)
  - [Identity Provider (IdP) Reference Architecture](infrastructure/architecture/identity-provider-reference-architecture/README.md)
  - [PKI Trust Hierarchy](infrastructure/architecture/pki-hierarchy/README.md)
  - [Secrets Management Platform (Vault-style)](infrastructure/architecture/secrets-management/README.md)
  - [Zero Trust Architecture (NIST SP 800-207)](infrastructure/architecture/zero-trust-architecture/README.md)
- **cicd**
  - [Artifact Signing and Provenance (Verify on Deploy)](infrastructure/cicd/artifact-signing-provenance/README.md)
  - [Branch Protection and Code Review](infrastructure/cicd/branch-protection-code-review/README.md)
  - [Branch-Based Code Promotion (GitFlow vs Trunk-Based)](infrastructure/cicd/code-promotion-branch-based/README.md)
  - [Environment-Based Code Promotion (Build Once, Promote the Same Artifact)](infrastructure/cicd/code-promotion-environment-based/README.md)
  - [Deployment Environment Protection and Approvals](infrastructure/cicd/environment-protection-approvals/README.md)
  - [Ephemeral Runner Isolation](infrastructure/cicd/ephemeral-runner-isolation/README.md)
  - [GitOps Pull-Based Deployment (In-Cluster Reconciler)](infrastructure/cicd/gitops-pull-based-deploy/README.md)
  - [OIDC Federation from CI to Cloud (Keyless Deploy)](infrastructure/cicd/oidc-to-cloud-federation/README.md)
  - [Pipeline Access Control (CI/CD RBAC)](infrastructure/cicd/pipeline-access-control/README.md)
  - [Secrets Management in Pipelines](infrastructure/cicd/secrets-management-in-pipelines/README.md)
- **network-security**
  - [Defense in Depth — Layered Firewall, IDS/IPS, and Host Defenses](infrastructure/network-security/defense-in-depth-firewall/README.md)
  - [mTLS in a Service Mesh](infrastructure/network-security/mtls-service-mesh/README.md)
  - [Network Segmentation and the DMZ](infrastructure/network-security/network-segmentation-dmz/README.md)
  - [Reverse Proxy and Web Application Firewall](infrastructure/network-security/reverse-proxy-waf/README.md)
  - [TLS 1.3 Handshake](infrastructure/network-security/tls-handshake/README.md)
  - [Remote Access VPN](infrastructure/network-security/vpn-remote-access/README.md)

### threat-defense

Attack-and-defense pairs mapped to the flows they abuse.

- [Adversary-in-the-Middle (AiTM) MFA Phishing](threat-defense/aitm-mfa-phishing/README.md)
- [Device Code Phishing](threat-defense/device-code-phishing/README.md)
- [Golden SAML](threat-defense/golden-saml/README.md)
- [Golden & Silver Ticket](threat-defense/golden-silver-ticket/README.md)
- [Kerberoasting](threat-defense/kerberoasting/README.md)
- [OAuth Consent Phishing (Illicit Consent Grant)](threat-defense/oauth-consent-phishing/README.md)
- [Pass-the-Hash / Pass-the-Ticket](threat-defense/pass-the-hash-ticket/README.md)
- [Token Theft & Replay](threat-defense/token-theft-replay/README.md)

### reference

Cross-cutting reference — personas and decision guides.

- **decision-guides**
  - [Choosing a Kerberos Delegation Model](reference/decision-guides/choosing-a-kerberos-delegation-model/README.md)
  - [Choosing an Authentication Protocol](reference/decision-guides/choosing-an-authentication-protocol/README.md)
  - [Choosing an Authorization Model](reference/decision-guides/choosing-an-authorization-model/README.md)
  - [Choosing an MFA Factor](reference/decision-guides/choosing-an-mfa-factor/README.md)
  - [Choosing an OAuth 2.0 Grant](reference/decision-guides/choosing-an-oauth-grant/README.md)
  - [Choosing Session vs Token](reference/decision-guides/choosing-session-vs-token/README.md)
  - [Choosing Workload Cloud Authentication](reference/decision-guides/choosing-workload-cloud-auth/README.md)
  - [SAML-to-OIDC Migration](reference/decision-guides/saml-to-oidc-migration/README.md)
- **personas**
  - [Access Review by Persona](reference/personas/access-review-by-persona/README.md)
  - [Authentication by Persona](reference/personas/authentication-by-persona/README.md)
  - [Credential Recovery by Persona](reference/personas/credential-recovery-by-persona/README.md)
  - [Enrollment by Persona](reference/personas/enrollment-by-persona/README.md)
  - [JML Lifecycle by Persona](reference/personas/jml-lifecycle-by-persona/README.md)

