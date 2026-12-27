# SmartLingo credential boundary audit

Status: validation complete

Owner: primary agent

## Outcome

Trace permanent credentials through the current source, Git history, web and Android outputs, API runtime, and release workflow. Fix confirmed repository exposure paths and verify each fix using synthetic credentials. Record the coverage and any owner action required for historical exposures or restricted external records.

## Context

- [Architecture and privacy boundaries](../ARCHITECTURE.md)
- [GitHub APK and Drive workflow](../CLOUD_WORKFLOW.md#build-and-upload-the-smartlingo-apk-on-request)
- [Environment and packaging](../ENVIRONMENT.md)

## Steps and ownership

1. Source and history worker owns the ignored, local scan workspace and its synthetic detection checks. The scanner reports only finding metadata.
2. API worker owns API code and tests. Release worker owns GitHub workflows and the related Android/release scripts and tests. These workers use the inherited session model.
3. Primary agent owns web and APK verification, remote metadata checks, integration, review and delivery. Shared manifests stay with the primary agent.

## Validation

- Run redacted scans on source, reachable Git objects, and built or released artifacts that are available locally. Exercise synthetic positive detections before using a clean result.
- Use mocked providers and isolated builds to check runtime and error paths. Verify offline learning and Android packaging with the regular local checks where available.
- Run the repository, staged and whitespace checks. Document unavailable external records and any remaining revocation, rotation or artifact remediation.

## Findings and decisions

- High severity, high confidence. A Google OAuth token document was present in three local tool checkpoint refs. The same document was absent from the 101 fetched GitHub branch histories, nine live pull request head histories and current main. The authorization's present validity and scope are unknown. The owner was notified privately to revoke and reauthorize the grant. Source protection covers the credential file and recognized OAuth tokens. Local checkpoint cleanup is a separate owner-controlled action.
- Medium severity, high confidence in the reproduced path. A credential-bearing provider exception could reach local API callers, and speech could persist the message and replay it. The API now converts adapter failures to safe messages and restricts terminal speech messages on record and replay. Reproduced with synthetic values. No production credential was seen in this path.
- High severity in a trace-enabled credentialed release, high confidence in the reproduced path. Node child-process diagnostics could expose signing or Drive credentials in stderr. An outer traced package launcher could do the same for API credentials before app code ran. The signed workflow now starts the guarded script directly, isolates release credentials, and disables tracing. The documented direct API launch avoids the outer diagnostic path. No production credential was seen in these tests.

See [the decision record](../decisions/0058-credential-disclosure-boundaries.md) for the runtime and tooling boundaries.

## Handoff

The refreshed branch inventory matched GitHub before checkpointing. The redacted scanner passed nine synthetic detections and reported zero skipped objects in the source scan. The production web export, a separate source-map export, 16 local APKs with nine distinct byte sequences, the verified Drive APK and a fresh APK with disposable signing all had only curriculum vocabulary matches. The existing speech ledger had zero persisted error messages to inspect. A separate direct API process with a synthetic key returned a clean health response and produced clean startup output under child-process diagnostics.

Repository and TypeScript checks passed, along with 51 tooling and 328 application tests. Browser checks passed for 20 practice and backup cases, 10 cold-offline cases, and 10 Android contracts. A fresh install on the isolated Android 15 emulator opened offline, retained the selected language in local storage and made eight monitored requests to the local WebView origin with no authorization header. Workflow YAML, Bash syntax and six mocked release cases passed. GitHub Actions was not dispatched.

GitHub Actions metadata was available for 17 runs. Anonymous runner-log downloads returned HTTP 403 and the single retained verification artifact returned HTTP 401. GitHub secret-scanning alerts returned HTTP 401 and the connected GitHub tool does not support that endpoint. The historically hosted implementation was inspected in Git history. No live hosted deployment was identified. Local scans cover recognizable credential formats and assignments. They do not establish provider validity or cover unreachable Git objects.

The remaining incident action is to revoke and reauthorize the affected Google grant and update the configured Drive workflow secret if it uses that grant. Keep the locally stored checkpoints restricted until that is done. See the [work log](../WORK_LOG.md#2026-11-29-audit-smartlingo-for-credential-exposure) for the delivery checkpoint.
