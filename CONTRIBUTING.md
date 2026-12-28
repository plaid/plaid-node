# Contributing

Instructions for contributing to [plaid-node][1]. A node.js client library for the [Plaid API][2]. This library is generated from the [Plaid OpenAPI spec][3].

The previous SDK in `legacy/` is generated from Plaid's internal sources. Changes to generated code in this repo are overwritten the next time the SDK is generated, so to report a problem with it, open an issue. Documentation files such as `README.md` and `MIGRATION.md` are maintained in this repo.

## Setup

If you find an issue, please investigate whether it is a type problem with [OpenAPI][3] or a problem with the generated SDK. Then open an issue and Plaid will investigate further.

## Running Tests

The package supports Node.js 18 and later. Install [pnpm](https://pnpm.io/), then install the dependencies with `pnpm install`.

- Run the unit and wire tests with `pnpm test`. To run only one set, use `pnpm test:unit` or `pnpm test:wire`.
- Run the previous SDK's Sandbox tests (`plaid/legacy`) by copying your `client_id` and Sandbox `secret` from the [Plaid Dashboard](https://dashboard.plaid.com/) into `CLIENT_ID` and `SECRET`, then running `pnpm exec vitest run --root legacy --project legacy-integration`.

[1]: https://github.com/plaid/plaid-node
[2]: https://plaid.com
[3]: https://github.com/plaid/plaid-openapi

## Reviewing a generated SDK candidate

Run **Review a generated Node SDK candidate** from `master` with the source workflow run ID to verify its signed package and source patch. The default dispatch only verifies. Check the proposed version and breaking changes, exported types, and changelog before approving a breaking candidate.

Maintainers can opt into candidate PR creation with `SDK_OPEN_CANDIDATES=true`. Configure the `sdk-candidate-pr` environment for `master` with the creator App's `SDK_CANDIDATE_APP_CLIENT_ID`, `SDK_CANDIDATE_APP_SLUG`, and environment-only secret `SDK_CANDIDATE_APP_PRIVATE_KEY`. Non-breaking candidates open ready for auto-merge when `SDK_AUTOMERGE_ENABLED=true` (using the separate `plaid-go-sdk-merge` App in `sdk-candidate-merge` with a PR-only bypass ruleset); breaking or major candidates always stay as drafts.

After merge, the tag workflow verifies the source patch, CI, approval (or verified non-breaking auto-merge), and exact merged commit before pushing a signed tag that starts the existing npm publishing workflow. Keep all private keys as environment-only secrets (never repository secrets); the caller passes them explicitly by name only because GitHub Actions requires named passthrough across reusable workflows. See the [signing controls](https://github.com/plaid/plaid-openapi/blob/d134bad0cc72c634d0b9b4dfee3855b99bb44f79/pipeline/candidates/tag/README.md) for details.
