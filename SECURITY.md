# Security policy

## Supported versions

Historical published v0.1.0 remains preserved; proposed v0.2.0 does not establish a new supported public version. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/polar-opposites-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).


Inspect archive identity, version, exact allowed runtime/model/type bytes and export maps. Original source/private illustrated manifests and historical neutral replacement archives must not enter strict distribution. Report provenance, unsafe text rendering, compromised model asset or dependency issues privately with SHA and neutral synthetic input; never include actual personal records.
