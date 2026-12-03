## New Features

- Release pages now carry only the full change list for every build — the `## New Features`, `## Improvements` and `## Bug Fixes` sections — with no version/package header prepended, matching the Mess Manager releases.

## Improvements

- A build's notes are written once in `RELEASE_NOTES.md` at the repo root; the Gradle release task embeds that file verbatim, so what is published is exactly what was written.
- The release body no longer lists commit hashes or changed files from `git log`.

Version '1.4.5' (build '1058')
```
