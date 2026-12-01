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

Run **Review a generated Node SDK candidate** from `master` with the source workflow run number to verify its signed package and source patch. The default dispatch only verifies. Check the proposed version and breaking changes, exported types, and changelog before approving an SDK candidate.

Maintainers can opt into draft PR creation with `NODE_SDK_OPEN_CANDIDATES=true`. Configure the `sdk-candidate-pr` environment for `master` with the creator App's `SDK_CANDIDATE_APP_CLIENT_ID`, `SDK_CANDIDATE_APP_SLUG` and secret `SDK_CANDIDATE_APP_PRIVATE_KEY`. Grant that App contents and pull request write access only on this SDK repository. A manual dispatch then accepts **Open a draft PR**, and the hourly check looks for new signed candidates.

After merging an approved candidate, **Sign an approved Node SDK candidate** can verify its source patch, CI, approval and exact merged tree by PR number. Manual verification is read-only by default. To retry a delayed release, select **Sign the verified tag** after enabling signed tags. The workflow uses the manifest and signature retained in the merged PR even after the candidate build artifacts expire. Release owners can opt into signing on merge after configuring the distinct publisher App, protected signing environment and CircleCI verification described in the [signing controls](https://github.com/plaid/plaid-openapi/blob/bbde472d644a150d180994ee21c31e42da49474d/pipeline/candidates/tag/README.md). Set `SDK_SIGNED_TAGS_ENABLED=true` only when a verified candidate should create a release tag and start the existing npm publishing workflow.
