## New

- Release pages now carry the full change list for every build — version header and package name, then `## New`, `## Changes` and `## Fixes` sections — the same layout as the Mess Manager releases.

## Changes

- A build's notes are written once in `RELEASE_NOTES.md` at the repo root; the Gradle release task embeds that file verbatim, so what is published is exactly what was written.
- The release body no longer lists commit hashes or changed files from `git log`.
