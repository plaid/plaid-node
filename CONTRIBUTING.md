# Contributing

Instructions for contributing to [plaid-node][1]. A node.js client library for the [Plaid API][2]. This library is fully generated from the [Plaid OpenAPI spec][3].

This library cannot directly accept PRs from the public as it is generated from internal Plaid sources on the internal Plaid Github instance and any changes made directly to this repo will be overwritten. If you submit a PR and it is accepted, a member of Plaid engineering will copy and paste your change into the upstream, internal version of this repo rather than merging your PR. 

Plaid employees should make any changes on the internal Plaid GitHub and not on the public repo. 

## Setup

If you find an issue, please investigate whether it is a type problem with [OpenAPI][3] or a problem with the [typescript-axios](https://github.com/OpenAPITools/openapi-generator/blob/master/docs/generators/typescript-axios.md) generator. Then open an issue and Plaid will investigate further.

## Running Tests

1. To build the docker image for the client tests, run `docker build -t plaid-node .`.
2. Go to the [Plaid Dashboard](https://dashboard.plaid.com/) and copy and paste your `client_id` and sandbox `secret` into the following command.
3. Run `docker run --rm -e CLIENT_ID=$CLIENT_ID -e SECRET=$SECRET plaid-node`.

If you wish to run a single test, edit the `Makefile` and rebuild the docker image using the command from step 1.

Code coverage information is written to `/coverage`.

[1]: https://github.com/plaid/plaid-node
[2]: https://plaid.com
[3]: https://github.com/plaid/plaid-openapi

## Reviewing a generated SDK candidate

Run **Review a generated Node SDK candidate** from `master` with the source workflow run ID to verify its signed package and source patch. The default dispatch only verifies. Check the proposed version and breaking changes, exported types, and changelog before approving a breaking candidate.

Maintainers can opt into candidate PR creation with `SDK_OPEN_CANDIDATES=true`. Configure the `sdk-candidate-pr` environment for `master` with the creator App's `SDK_CANDIDATE_APP_CLIENT_ID`, `SDK_CANDIDATE_APP_SLUG`, and environment-only secret `SDK_CANDIDATE_APP_PRIVATE_KEY`. Non-breaking candidates open ready for auto-merge when `SDK_AUTOMERGE_ENABLED=true` (using the separate `plaid-go-sdk-merge` App in `sdk-candidate-merge` with a PR-only bypass ruleset); breaking or major candidates always stay as drafts.

After merge, the tag workflow verifies the source patch, CI, approval (or verified non-breaking auto-merge), and exact merged commit before pushing a signed tag that starts the existing npm publishing workflow. Keep all private keys as environment-only secrets (never repository secrets); the caller passes them explicitly by name only because GitHub Actions requires named passthrough across reusable workflows. See the [signing controls](https://github.com/plaid/plaid-openapi/blob/d134bad0cc72c634d0b9b4dfee3855b99bb44f79/pipeline/candidates/tag/README.md) for details.
