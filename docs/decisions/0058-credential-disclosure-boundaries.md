# 0058 Keep credential-bearing errors and diagnostics private

Accepted 2026-11-29.

Provider adapters can throw arbitrary errors. The practice and speech services translate adapter failures to approved public messages. Speech also validates the public status and message when recording or replaying a terminal failure, including older attempt records. Existing safe outcomes remain replayable and speech retention stays on the existing schedule.

Node child-process tracing can report the environment of a subprocess. Signed builds and Drive delivery refuse to start in that trace mode. The hosted workflow disables Node and Bash tracing before credentialed operations and calls the signing script directly. Only the tools that need signing or Drive credentials receive them. The documented direct API startup avoids subprocess launchers for the same reason. These controls cannot sanitize an already traced parent process.

Git ignores common local credential filenames. The staged check rejects forced additions and recognizable OAuth token formats, with redacted output for credential-bearing filenames. Private OAuth files belong outside the checkout. Source fixes cannot invalidate an exposed authorization. Revocation and reauthorization belong at the credential issuer.

[Audit and validation](../plans/0069-credential-boundary-audit.md)
