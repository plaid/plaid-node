See full changelog for the OpenAPI schema (OAS) [here](https://github.com/plaid/plaid-openapi/blob/master/CHANGELOG.md).

# 53.0.0
- Update both clients to [OpenAPI 2020-09-14_1.851.3](https://github.com/plaid/plaid-openapi/blob/549cec41d1c6709afeb3491abc666144387eef8c/CHANGELOG.md).

## OpenAPI Schema Changes
### 2020-09-14_1.851.3

- Document Servicing V3. `/cra/servicing/subscription/create`, `/cra/servicing/subscription/update`, `/cra/servicing/subscription/get` and `/cra/servicing/subscription/list` now show `PLAID_NETWORK` scope and the `cra_cashflow_insights`, `cra_lend_score`, `cra_lend_score_complete`, `cra_income_complete` and `cra_network_insights` products. `/cra/report/get` now shows the `SERVICING` `decision_stage` and the `ACCOUNT_REVIEW_CREDIT`, `ACCOUNT_REVIEW_NON_CREDIT` and `SECONDARY_INVESTOR` permissible purposes. The `CRA_REPORT_UPDATED` webhook and `/sandbox/cra/servicing/simulate` now point to `/cra/report/get` with `SERVICING` for retrieving a subscription's report.


### 2020-09-14_1.851.2

- Add `cra_prism` and `cra_ultrafico` to the `Products` enum and document them in Link, Item consent, and Plaid Check report requests, responses, and webhooks.

### 2020-09-14_1.851.1

- Internal changes only.

### 2020-09-14_1.851.0

- [Breaking] `risk_check.score` in `/business_verification/create` and `/business_verification/get` is now nullable. When neither the business search nor website analysis returns risk evidence, `risk_check` returns `status: success` with `score: null` instead of `status: failed` with a score of `0`, which read as the highest risk. Missing risk evidence isn't treated as a failure; the verification's own `status` still reflects a business that was not found. Clients that read `risk_check.score` as an integer need to handle `null`.
- Add `waiting_for_prerequisite`, `not_applicable`, `manually_approved` and `manually_rejected` to the `status` of `business_verification` and `risk_check`, and `waiting_for_prerequisite`, `manually_approved` and `manually_rejected` to the `status` of `watchlist_screening`, in `/business_verification/create` and `/business_verification/get`. `waiting_for_prerequisite` reports a step that is waiting for an earlier step to finish, and `active` a step that is running. `not_applicable` reports the business verification and risk checks for a sole proprietor. `manually_approved` and `manually_rejected` are reserved for reviewer overrides of a step's result. Clients that validate these enums need to accept the new values.
- [Breaking] Remove `business_verification.business_details.website_analysis.status` from `/business_verification/create` and `/business_verification/get`. Website analysis no longer decides whether a verification passes, so it has no status of its own: its results appear with `business_verification`, and its fields are empty or `no_data` when no result is available.
- Document that `business_verification` and `risk_check` in `/business_verification/create` and `/business_verification/get` are returned from creation. Until a check finishes, its `status` is `waiting_for_prerequisite` or `active`, its score is `null`, and its results are `no_data` or empty; for a sole proprietor, both checks are `not_applicable` with the same empty results.
- Document which score `risk_check.score` in `/business_verification/create` and `/business_verification/get` reports: the website risk score when the website risk rating alone failed the check or the business search found no business, a combined score when the business search and website risk scores were weighed together, and otherwise the business search risk score.

### 2020-09-14_1.850.1

- The `CONSENT_UPDATED` webhook is now generally available for Chase Items.

### 2020-09-14_1.850.0

- `/cra/report/get` adds `transaction_count` to each `cra_income_insights` income stream. `transaction_count` is the number of transactions that make up the stream. Unlike `transactions`, it is populated for every `scope`.

### 2020-09-14_1.849.1

- Require `idempotency_key` on `/wallet/payee/verification/create` so a retried request returns the original check instead of creating a second one. The endpoint is hidden from public documentation until it is generally available.

### 2020-09-14_1.849.0

- Add Form 1099-NEC to the form and document types in the Payroll Income response.

### 2020-09-14_1.848.0

- Internal changes only.

### 2020-09-14_1.847.2

- Deprecate the legacy Protect event that signals Link completion. See the [Protect user event webhook reference](https://plaid.com/docs/api/products/protect/#protect_user_event) for the `PROTECT_RUN_FINISH` event and example payload.
- Document when to call `/protect/compute` for Trust Index Link session models and how to retry `SESSION_NOT_READY`.

### 2020-09-14_1.847.1

- Allow `/cra/check_report/create` to be called with an OAuth2 access token carrying the `cra:refresh` scope, including a delegated token. With a delegated token, the report's webhooks go to the `webhook` URL the partner passes. Existing `client_id` and `secret` authentication is unchanged.

### 2020-09-14_1.847.0

- [Breaking for Go] In the Go client library, `public_token` on `/user_account/session/get` becomes optional: `NewUserAccountSessionGetRequest` no longer takes it and now takes no arguments, and `UserAccountSessionGetRequest.PublicToken` becomes `*string`. Existing callers must drop the argument and set the token with `SetPublicToken`.

### 2020-09-14_1.846.0

- Add `cra_home_lending_insights` for Home Lending Insights in CRA reports. Existing SDK integrations remain compatible.

### 2020-09-14_1.845.2

- Clarify that the `PARTIAL_INSTANT_WITH_OBSERVATION_WINDOW` guarantee outcome conditionally guarantees the remaining amount, not an additional amount, after the observation window.

### 2020-09-14_1.845.1

- (pre-release) Remove `proliferation_financing` from `AdverseMediaRiskType`.

### 2020-09-14_1.845.0

- Add the nullable `watchlist_screening` check to `/business_verification/create` and `/business_verification/get` responses, including its status and entity watchlist screening ID.

### 2020-09-14_1.844.0

- [Breaking] The `status` field of `/watchlist_screening/individual/update` and `/watchlist_screening/entity/update` requests is now the new `UpdateWatchlistScreeningStatus` enum (`rejected`, `pending_review`, `cleared`) instead of `WatchlistScreeningStatus`. The accepted values haven't changed, but typed client libraries need to use the new enum when setting `status`.
- (pre-release) Add adverse media to Monitor. `/watchlist_screening/individual/hit/list` and `/watchlist_screening/entity/hit/list` can return hits with the new `list_code` `ADVERSE_MEDIA`, whose new `adverse_media` object holds the hit's `risk_types`, up to 200 of the newest news `articles` behind it, and the hit's total `article_count`. A program that screens for adverse media includes `ADVERSE_MEDIA` in `lists_enabled`. `WatchlistScreeningStatus` gains `processing`: a new screening in a program that screens for adverse media is `processing` until its first adverse media check finishes, then moves to `cleared` or `pending_review` and fires `STATUS_UPDATED`. A screening can't be reviewed or have its `status` set while it is `processing`, and `processing` can't be set with an update request. If the check fails, the screening stays `processing` and the nightly rescan retries it. Rescans and search-term updates don't return a screening to `processing`. An adverse media check returns at most 100 hits for a screening. These are hidden from public documentation until adverse media is generally available.

### 2020-09-14_1.843.1

- Correct the description of the `PARTIAL_INSTANT_WITH_OBSERVATION_WINDOW` guarantee outcome: a partial amount is guaranteed instantly, and an additional amount is conditionally guaranteed subject to an observation window.

### 2020-09-14_1.843.0

- [Breaking] The `/cra/report/create` and `/cra/report/get` request schemas and the `/cra/report/get` response now mark `consumer_report_permissible_purpose` as optional. Callers using `PLAID_NETWORK` or `CLIENT_USER` must still send the field, and reports returned for either scope still include it. Clients upgrading to a regenerated SDK may need to update code that reads or sets this field.

### 2020-09-14_1.842.2

- Internal changes only.

### 2020-09-14_1.842.1

- Internal changes only.

### 2020-09-14_1.842.0

- Internal changes only.

### 2020-09-14_1.841.0

- [Breaking] `/cra/servicing/subscription/create`, `/cra/servicing/subscription/update`, `/cra/servicing/subscription/get` and `/cra/servicing/subscription/list` now describe `products` with `CraReportProduct`, the same product configuration `/cra/report/create` accepts. `CraSubscriptionProductConfig`, `CraBaseReportProductConfig`, `CraIncomeInsightsProductConfig` and `CraQualifyProductConfig` are removed. Request JSON for Base Report and Qualify is unchanged. Income Insights `options` take `income_insights_filter`; the Income Insights version is selected by `version`.

### 2020-09-14_1.840.0

- Add `days_requested` to `/cra/servicing/subscription/create` and `/cra/servicing/subscription/update`, and return it on `/cra/servicing/subscription/get` and `/cra/servicing/subscription/list`. It defaults to 180, with a maximum of 731, and is only supported for subscriptions with a `cadence`. Existing subscriptions return 180. Add `days_requested` to `reset_fields` on `/cra/servicing/subscription/update`.

### 2020-09-14_1.839.1

- Add `upward` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Upward integration.

### 2020-09-14_1.839.0

- **Breaking:** Move the Business Verification digital presence check into `business_verification.business_details.website_analysis`, and remove the top-level `digital_presence_check` field from `/business_verification/create` and `/business_verification/get`. `website_analysis` now includes the check's `status`, `score`, and the `address`, `phone_number`, `email_address`, and `website` match summaries. It also includes the fields that were under `digital_presence_check.website_analysis` (`is_parked`, `email_is_deliverable`, `website_build_status`, `whois_record`, and `ssl`), next to `social_profiles` and `reviews`. The `BusinessDigitalPresenceCheck` and `BusinessWebsiteAnalysis` schemas are removed, and `BusinessVerificationStatus__WebPresenceCheck` is renamed to `BusinessVerificationStatus__WebsiteAnalysis`.
- **Breaking:** Remove `business_verification.website` from `/business_verification/create` and `/business_verification/get`. The business search never returned a website match, so it was always `no_data` or `no_input`; use `business_details.website_analysis.website` for the website match and `business_details.websites` for the provider's website.
- Return `business_verification` for a completed verification with website analysis even when the business search found no match, as for industry classification. Its `business_details` has `null` scalars and empty lists, and `website_analysis` reports the website analysis results.
- Add `listed_phone_number`, `listed_address`, and `listed_website` to each review in `business_details.website_analysis.reviews`: the contact details on the review listing. `listed_phone_number` is a `BusinessReviewPhoneNumber` object whose `number` is in E.164 format, or `null` when the listing has no valid phone number. `listed_address` is a `BusinessReviewAddress` object whose `full` is the address as written on the listing, or `null` when the listing has no address. `listed_website` is as written on the listing.
- Update the `TIN_VERIFICATION_UNAVAILABLE` warning description: a business verification no longer fails when TIN verification is still unavailable after 24 hours. `business_verification.tin.summary` is `no_data` and the verification completes based on its other checks.
- Document when `business_verification` and `risk_check` are `null`: until the verification is `success` or `failed`, and after that only when the business search found no match and the other checks produced no results.

### 2020-09-14_1.838.3

- `/protect/compute` may return `SESSION_NOT_READY` (retry) or the new `SESSION_INELIGIBLE` (do not retry) for link-session models, and `SESSION_INELIGIBLE` for device-session models that can never be scored. Update the endpoint description to say which code means retry and which means stop.

### 2020-09-14_1.838.2

- Tighten the `persistent_account_id` description and name the Sandbox institutions that return it.

### 2020-09-14_1.838.1

- Document which custom Sandbox user fields Sandbox generates data for when they're omitted, and which account types use `numbers`, `liability`, and `inflow_model`. Correct the `TransactionOverride` description, which said every account gets random transactions, and the `OverrideAccountType` description, which implied every account type and subtype pair is supported.

### 2020-09-14_1.838.0

- Publish the `BUSINESS_VERIFICATION` `STATUS_UPDATED` webhook schema and example. The webhook is sent whenever a business verification's status changes, including when it moves to `pending_review` and when it reaches `success` or `failed`.
- Clarify Business Verification request behavior and result interpretation, including verification statuses (with `pending_review`), match summaries, scores, address validation, website analysis, industry classification, and unavailable results.
- Remove `not_applicable` from the `digital_presence_check.status` enum. It was never returned; `digital_presence_check` is `null` when website analysis isn't enabled.
- Make `risk_check.score` non-nullable. It is always returned when `risk_check` is present.

### 2020-09-14_1.837.0

- Add the `ITEMS_OMITTED` warning code to `/cra/report/get`: one warning per Item left out of a `CLIENT_USER` report because it had an error, expired consent or no shared accounts, with the Item's `item_id` and error in `cause`. Send the user through Link update mode to repair the Item, then refresh the report. It is not returned for `PLAID_NETWORK` reports.

### 2020-09-14_1.836.3

- Remove the external docs URL for `/protect/user/insights/get`.

### 2020-09-14_1.836.2

- Update `/credit/audit_copy_token/create` and `/credit/audit_copy_token/update` to describe Asset Report tokens as the supported input.

### 2020-09-14_1.836.1

- Internal changes only.

### 2020-09-14_1.836.0

- Internal changes only.

### 2020-09-14_1.835.12

- Document limits and timeouts for `/beta/webhook_events/list`: a request can include up to 100 `item_ids`, and up to 10 values each in `webhook_types` and `webhook_codes`. A request that takes too long fails with `REQUEST_TIMEOUT` (HTTP 504); the description explains how to narrow the request.

### 2020-09-14_1.835.11

- Allow `/cra/check_report/partner_insights/get` to be called with an OAuth2 access token carrying the `cra:read` scope, including a delegated token. Existing `client_id` and `secret` authentication is unchanged.

### 2020-09-14_1.835.10

- Fix the Auth docs links in the `account_filters` description on `/link/token/create` and the `/auth/get` and `/processor/auth/get` descriptions, and reword these descriptions to say that checking, savings, and cash management accounts are eligible for Auth by default.

### 2020-09-14_1.835.9

- Add `buy now pay later` as a loan account subtype, for buy now, pay later provider accounts.

### 2020-09-14_1.835.8

- `/transactions/refresh` and `/processor/transactions/refresh` now work on Capital One (`ins_128026`) Items that contain only non-depository accounts, unless the Item was created before May 18, 2026 and hasn't been through update mode since. Those Items still return `PRODUCTS_NOT_SUPPORTED`.

### 2020-09-14_1.835.7

- Deprecate `/processor/stripe/bank_account_token/create`. New Stripe integrations should use `/processor/token/create` with `processor` set to `stripe`, and existing integrations must migrate by July 12, 2027.
- Remove the pointer to `/processor/stripe/bank_account_token/create` from the `/processor/token/create` description.
- Document that some UK banks accept only the consent's `reference` on payments made with `/payment_initiation/consent/payment/execute`, and that the value sent is returned as `adjusted_reference`.
- Fix the `externalDocs` links for `/protect/cash_advance/decision/create`, `/protect/cash_advance/repayment/create`, and `/protect/cash_advance/feedback/upload` to point to the docs anchors.
- Document the validations a `/protect/cash_advance/feedback/upload` file must pass to be accepted.
- Document `/beta/cash_advance/income_insights/v1/get`, which returns a user's top income streams for Cash Advance Index, and clarify that its `next_payment_amount` is the top stream's monthly net income, not the amount of the next payment.
- Note in the `/auth/get`, `/processor/auth/get`, and `account_filters` descriptions that brokerage, money market, HSA, and limited purpose checking accounts can be enabled for use with Auth.

### 2020-09-14_1.835.5

- Show `cra_home_lending_voa` request, response, report format, and webhook product values in the public API docs for `/link/token/create`, `/cra/report/create`, `/cra/report/get`, and `CRA_REPORT_READY`.

### 2020-09-14_1.835.4

- (pre-release) `/business_verification/create` and `/business_verification/get` can return `pending_review` as the overall `status` when a screening hit requires review before the verification can complete.

### 2020-09-14_1.835.3

- Clarify when `options.min_last_updated_datetime` is required on `/accounts/balance/get` and `/processor/balance/get` for Capital One (`ins_128026`). Capital One Items created or updated through update mode since May 18, 2026 provide real-time balances for all accounts and ignore it. Customers who may have older Capital One Items should keep providing it for Items with non-depository accounts. Behavior is unchanged.

### 2020-09-14_1.835.2

- Allow `/cra/report/create` to be called with an OAuth2 access token carrying the new `cra:refresh` scope, including a delegated token. Existing `client_id` and `secret` authentication is unchanged.

### 2020-09-14_1.835.1

- Remove references to the retired Link Recovery beta from the `EVENTS` and `SESSION_FINISHED` webhook descriptions.

### 2020-09-14_1.835.0

- Added `error_code_reason`, `documentation_url` and `suggested_action` to `CheckReportRepairableItem`. These fields were already returned and are now documented.

### 2020-09-14_1.834.0

- Add `/wallet/payee/verification/create` and `/wallet/payee/verification/get` to check a payee name against the account holder name before a payout, and an optional `payee_verification_id` on `/wallet/transaction/execute`. These are hidden from public documentation until they are generally available.

### 2020-09-14_1.833.1

- Document the 31-day Consumer Report history requirement for generating an Employment Refresh PDF with `/cra/check_report/verification/pdf/get`.

### 2020-09-14_1.833.0

- Add the beta `/beta/incidents/v1/get` contract and required incidents, planned maintenance, and announcements to `/beta/issues/v1/match`.

### 2020-09-14_1.832.0

- (pre-release) `/business_verification/create` and `/business_verification/get` add `business_verification.business_details.website_analysis`, the social media profiles and review site listings the data provider found during website analysis, with a confidence level for each and the rating, review count, and summary of each listing. It is `null` when the verification did not include website analysis.

### 2020-09-14_1.831.1

- `balances.last_updated_datetime` is no longer returned for Capital One (`ins_128026`) accounts, because Capital One now provides real-time balances. It is now returned only for Apple Card (`ins_136439`).

### 2020-09-14_1.831.0

- (pre-release) Add `cra` to `Products`. On `/link/token/create`, `products: ["cra"]` with `cra_report_parameter.is_embedded_cra_consent: true` requests a consent-only Plaid Check Link session for the precomputed insights named in `cra_report_parameter.products`.

### 2020-09-14_1.830.0

- (pre-release) Add `is_embedded_cra_consent` to `cra_report_parameter` on `/link/token/create` to request an Embedded CRA Consent session.

### 2020-09-14_1.829.0

- [Breaking] (pre-release) Require `template_id` and remove request `options` for `/business_verification/create`; checks are configured by the selected template.
- (pre-release) Return the applied template as `template: { id, version }` from `/business_verification/create` and `/business_verification/get`, matching Identity Verification.
- (pre-release) Add optional, nullable `is_idempotent` only to `/business_verification/create`. Duplicate creates return HTTP 400 unless this flag is `true`, which returns the existing verification without changing inputs or rerunning checks.

### 2020-09-14_1.828.2

- Add `coinbase` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Coinbase integration.

### 2020-09-14_1.828.1

- Add the optional `additional_consented_products` field to `options` in `/sandbox/public_token/create`, matching the `/link/token/create` field of the same name. The field is hidden from public documentation until it is generally available.

### 2020-09-14_1.828.0

- [Breaking for Go] Mark `personal_finance_category` and `counterparties` in `Transaction` required to match API behavior: both are always returned. `personal_finance_category` is `null` when it isn't requested, and `counterparties` is `[]` when there are none. Python client libraries older than 11.3.0 that don't request the counterparty beta now also receive `counterparties`, as `[]`.
- [Breaking for Go] Mark `primary` and `detailed` in `PersonalFinanceCategory` nullable to match API behavior: `/transactions/enrich` returns `null` when enrichment finds no category, and Base Report transactions return `null` when a stored category has no value. API responses don't change.

### 2020-09-14_1.827.0

- [Breaking for Go] Mark `names`, `phone_numbers`, `emails` and `addresses` in `Owner` nullable to match API behavior: some identity and Base Report owners return `null` for an empty list.
- [Breaking for Go] Mark `primary` in `Address` required to match API behavior: it's always returned, including `false`.

### 2020-09-14_1.826.0

- Add `error_code` to `CraCreditProfileLendScore`, returned in `report.lend_scores` by `/cra/credit_profile/report/get` and in `attributes.lend_scores` for the `cra_qualify` product in `/cra/report/get`. It names why the LendScore could not be computed, using the same codes as `scores[].error_code` on the LendScore product, and is `null` when a score was computed. `error_reason` is unchanged.

### 2020-09-14_1.825.1

- Add `force_product_error` to the custom Sandbox user configuration, for testing a product request that fails after the Item is created.

### 2020-09-14_1.825.0

- [Breaking for Go] Add `warnings` as an array of objects with a `warning_code` field, currently `TIN_VERIFICATION_UNAVAILABLE`, to `/business_verification/create` and `/business_verification/get` responses. The array is empty when there are no warnings for the business verification. Go response constructors now require a `warnings` argument.

### 2020-09-14_1.824.0

- Add `other` to the `InstitutionsSearchAccountFilter` model and mark it nullable. No request or response references this model, so API behavior is unchanged.

### 2020-09-14_1.823.4

- `original_purchase_datetime` in `HoldingTaxLot` is returned without trailing zero milliseconds, for example `2021-03-01T00:00:00Z` instead of `2021-03-01T00:00:00.000Z`. The value is the same.

### 2020-09-14_1.823.3

- Document the `INVESTMENTS_TRANSACTIONS: HISTORICAL_UPDATE` webhook as firing when an Item's historical investment transaction pull is completed, and that `/investments/transactions/get` may return only a short recent history of transactions (typically up to 30 days) until it fires.
- Add `HISTORICAL_UPDATE` to the `webhook_code` values accepted by `/sandbox/item/fire_webhook`, to fire an `INVESTMENTS_TRANSACTIONS: HISTORICAL_UPDATE` webhook for a Sandbox Item.
- Document `investments.async_update` on `/link/token/create`. It defaults to `false` for Plaid teams created before November 18, 2026; for Plaid teams created on or after that date, it is ignored and the full history is always pulled asynchronously after Link.
- Document that `options.async_update` on `/investments/transactions/get` is ignored, and the extraction is always asynchronous, for Plaid teams created on or after November 18, 2026.

### 2020-09-14_1.823.2

- Point the documentation links for the `/cra/servicing/subscription/*` endpoints at the Servicing section of the Plaid Check API reference.

### 2020-09-14_1.823.1

- Document these Base Report fields in the API reference. They were already in the schema and client libraries but hidden from the docs.
  - `base_report_version` and `exclude_transactions` in `base_report` in `/cra/check_report/create` and `cra_options.base_report` in `/link/token/create`.
  - `exclude_transactions` in the `cra_base_report` product `options` in `/cra/report/create` and `cra_report_parameter.products` in `/link/token/create`.
  - `holder_category` and `investments` on Base Report accounts in `/cra/check_report/base_report/get` and `/cra/report/get`.

### 2020-09-14_1.823.0

- Add `document_id` to `Owner`. Only `/identity/documents/uploads/get` returns it: the ID of the uploaded document the owner information came from, or `null`.
- [Breaking for Go] Mark `documents` in `AccountIdentityDocumentUpload` and `risk_signals` in `IdentityDocumentUploadRiskInsights` required and nullable to match API behavior: `/identity/documents/uploads/get` returns `null` when an account has no uploaded documents or a document has no risk signals.

# 52.2.0
- Update both clients to [OpenAPI 2020-09-14_1.822.3](https://github.com/plaid/plaid-openapi/blob/2da9016c964c788e25c3ca8e0e5e5dbe9b7f5679/CHANGELOG.md).

# 52.1.0
- Update both clients to [OpenAPI 2020-09-14_1.822.3](https://github.com/plaid/plaid-openapi/blob/9afd694054b8eaad37040f3f668a6ecadb8da47f/CHANGELOG.md).

## OpenAPI Schema Changes
### 2020-09-14_1.822.3

- Add `PENDING_EXPIRATION` to the webhooks `/sandbox/item/fire_webhook` can fire.

# 52.0.0
- Updating to OAS 2020-09-14_1.822.2

## OpenAPI Schema Changes
### 2020-09-14_1.822.2

- Give `network` in `/transfer/ledger/withdraw` its own description: withdrawals accept `ach` or `same-day-ach`, with limits of $10,000,000 per Standard ACH withdrawal and $1,000,000 per Same Day ACH withdrawal, and `same-day-ach` withdrawals submitted after the Same Day ACH cutoff may be downgraded to Standard ACH.

### 2020-09-14_1.822.1

- (pre-release) Align Business Verification response examples with the fictional ACME Widgets Sandbox business, including an initial active verification and completed optional checks.

### 2020-09-14_1.822.0

- [Breaking for Go] Return `[]` instead of `null` for `monthly_summaries`, `top_categories`, `category_details`, `top_providers` and `top_merchants` in Asset Report account insights when there's no data, and mark them required.

### 2020-09-14_1.821.0

- [Breaking for Go] Match the Auth number types to API behavior. API responses don't change.
  - Mark `is_tokenized_account_number` in `NumbersACH` required: it's always returned.
  - Mark `ach`, `eft`, `international` and `bacs` in `ProcessorNumber` required: they're always returned, as `null` for number types the account doesn't have.
  - Mark `iban` and `bic` in `NumbersInternational` nullable: the one we don't have is `null`.
  - Mark `account` and `routing` in `NumbersACH`, and `account` in `NumbersEFT`, nullable: they can be `null` for some non-depository accounts.
- [Breaking for Go] Mark `network_status` in `AccountVerificationInsights` optional and nullable, and `previous_returns` nullable, to match API behavior: each is left out when that check wasn't run. API responses don't change.

### 2020-09-14_1.820.0

- [Breaking] Add response-only Bacs types, replacing `RecipientBACS`, `RecipientBACSNullable` and `WalletTransactionCounterparty` in responses: `RecipientBACSInResponse` for `numbers.bacs` in `/wallet/create`, `/wallet/get` and `/wallet/list`; `RecipientBACSNullableInResponse` for `bacs` in `/payment_initiation/recipient/get` and `/payment_initiation/recipient/list`, `refund_details.bacs` in `/payment_initiation/payment/get` and `/payment_initiation/payment/list`, and `payer_details.bacs` in `/payment_initiation/consent/get`; and `WalletTransactionCounterpartyInResponse` for `counterparty` in `/wallet/transaction/get` and `/wallet/transaction/list`. API responses don't change. Requests keep the existing types and validation.
- [Breaking for Go] In these response types and in `SenderBACSNullable`, remove the `minLength` checks on `account` and `sort_code` and mark both required to match API behavior: they're always returned with `bacs`, as `""` when the account details are incomplete. This fixes client libraries that rejected those responses.
- [Breaking for Go] Mark `standing_order_metadata` in `PaymentInitiationMetadata` optional to match API behavior: it's left out when the institution has no standing order data.

### 2020-09-14_1.819.0

- [Breaking for Go] Mark `location` in `BaseReportTransaction` nullable, matching `AssetReportTransaction`. Base Report transactions omit `location` when the report doesn't include transaction insights.

### 2020-09-14_1.818.1

- Add UltraFICO (`cra_ultrafico`) to `/cra/report/create`, `/cra/report/get`, and `cra_report_parameter` on `/link/token/create`. UltraFICO requires lender, application, and base FICO score inputs and returns its scores alongside the eligible accounts, owners, identity match scores, and primary account predictions used to generate them. The product is not yet available to clients.

### 2020-09-14_1.817.1

- Mark the `ITEM` `CONSENT_UPDATED` webhook as beta in its description.

### 2020-09-14_1.817.0

- [Breaking for Go] Mark `nsf_overdraft_transactions_count`, `nsf_overdraft_transactions_count_30d`, `nsf_overdraft_transactions_count_60d`, and `nsf_overdraft_transactions_count_90d` nullable in the report and account `attributes` of `/cra/check_report/base_report/get` and the account `attributes` of `/cra/monitoring_insights/get`. They stay optional, and are left out when a report has no NSF counts instead of being returned as `0`.

### 2020-09-14_1.816.0

- [Breaking for Go] Mark `products` in `Item` required to match API behavior: it's always returned, as `[]` when empty.
- [Breaking for Go] Mark `last_webhook` in `ItemStatus` required to match API behavior: `/item/get` returns it as `null` when no webhook has been sent for the Item.
- [Breaking for Go] Mark `created_at` in `ItemWithConsentFields` nullable so generated Go clients represent it as optional. It can be left out, and is never `null`.
- Add `DATABASE_INSIGHTS_API` to `ItemAuthMethod`: `auth_method` is already `DATABASE_INSIGHTS_API` for Items whose Auth data was provided via `/auth/verify`.

### 2020-09-14_1.815.2

- Add `530a` as an investment account subtype, for Trump Accounts (IRC Section 530A).

### 2020-09-14_1.815.1

- Clarify the `income_insights_version` description. Integrations with a default Income Insights version configured should omit it to keep that version and set `II2` only when migrating to Income Insights V2; integrations without a configured default must set `II2`. The version is fixed when Income Insights is generated, so `/cra/check_report/income_insights/get` returns a report generated by `/link/token/create` or `/cra/check_report/create` at the version used in that call.

### 2020-09-14_1.815.0

- [Breaking for Go] Mark `holder_category` on accounts in `/cra/check_report/base_report/get`, `/cra/monitoring_insights/get`, and the `/cra/report/get` Base Report required and nullable. It is always returned, and is `null` when the extracted category is unavailable, instead of being omitted.

### 2020-09-14_1.814.2

- Deprecate `cra_document_upload_results` in the `/link/token/get` session `results` object and remove it from the API reference. The CRA document upload Link flow it reported on was never released, so the field has always been `null`; it remains in the response and in the client libraries for backward compatibility.

### 2020-09-14_1.814.1

- Allow `/identity_verification/create` and `/identity_verification/retry` to be called with a delegated OAuth2 access token carrying the new `identity_verification:write` scope, and `/identity_verification/get` and `/identity_verification/list` with the new `identity_verification:read` scope. Existing `client_id` and `secret` authentication is unchanged.

### 2020-09-14_1.814.0

- Add the `ITEM` `CONSENT_UPDATED` webhook, fired when a user changes their consent duration at their institution and the Item's `consent_expiration_time` changes. The payload carries the new `consent_expiration_time` value, or `null` when the Item no longer expires. Currently fired only for Chase items. `CONSENT_UPDATED` can also be fired from `/sandbox/item/fire_webhook`.

### 2020-09-14_1.813.0

- (pre-release) `/business_verification/create` and `/business_verification/get`: `business_verification.business_details` now also carries the business the data provider matched: its name, alternative names, entity type, incorporation date and state, addresses with deliverability and sources, phone numbers, email addresses, websites, officers, state registrations with their registered agents, and SEC EDGAR registrations. These are `null` or empty when there is no business search result. `business_verification.match_details` is removed; its data is now in `business_details`.

### 2020-09-14_1.812.0

- (pre-release) `/business_verification/create` and `/business_verification/get` add `business_verification.address.validation`, which reports how the data provider validated the submitted address: a validation `level`, the `standardized_address` with `lat` and `lon`, and its `deliverability`. It is `null` when the provider returned no validation result, which is always the case for addresses outside the US.

### 2020-09-14_1.811.0

- Add `acats_dtc_number` to the `numbers` override for `user_custom` Sandbox accounts. On a brokerage account it sets the DTC participant number returned in `numbers.acats[].dtc_numbers` by `/auth/get` and `/investments/auth/get`.

### 2020-09-14_1.810.0

- [Breaking for Go] Mark `verification_insights` in `AccountBase` nullable. API responses don't change: it's still left out for accounts without Database Auth insights.
- Add `payroll` to `AccountType`. Payroll accounts already return it.

### 2020-09-14_1.809.0

- Add the optional `base_report_version` field, with the new `BaseReportVersion` enum, to `base_report` in `/cra/check_report/create` and `cra_options.base_report` in `/link/token/create`. The field is hidden from public documentation until it is generally available.
- Add the optional `exclude_transactions` field to the `cra_base_report` product `options` in `/cra/report/create` and `cra_report_parameter.products` in `/link/token/create`. The field is hidden from public documentation until it is generally available.
- Add the optional `holder_category` field to Base Report accounts in `/cra/report/get`. The field is hidden from public documentation until it is generally available.
- Add the optional `investments` field to accounts in `/cra/check_report/base_report/get`. The field is hidden from public documentation until it is generally available.

### 2020-09-14_1.808.0

- Add an optional `investments` field to the Base Report accounts returned by `/cra/report/get`, including holdings, securities, and investment transactions. The field is hidden from documentation and is not yet returned by the API.

### 2020-09-14_1.807.1

- Update the limited-purpose checking account link in the `balances.available` and `balances.current` descriptions to point at the renamed documentation section. Description-only change.

### 2020-09-14_1.807.0

- (pre-release) Correct the Home Lending VOA account schema references so generated client libraries use the named balance, metadata, attribute, and ownership types. API responses are unchanged.

### 2020-09-14_1.806.0

- `/business_verification/create` and `/business_verification/get`: industry predictions now include confidence (`low`, `medium`, or `high`) and related MCC and SIC codes, with distinct `BusinessMerchantCategoryCode` and `BusinessStandardIndustrialClassificationCode` types.

### 2020-09-14_1.805.1

- Add Prism (`cra_prism`) to the `products` unions of `/cra/report/create`, `/cra/report/get`, and `cra_report_parameter` on `/link/token/create`. Prism requires an `options` object naming the version of each Prism product to evaluate (`cashscore`, `insights`, `detect`, `extend`); a product whose version is omitted is not evaluated. The product is not yet available to clients.

### 2020-09-14_1.805.0

- Add `consumer_disputes` to the accounts in `items` returned by `/cra/report/get` for `cra_income_insights` and `cra_income_complete`, and to the accounts in `items` returned by `/cra/check_report/income_insights/get`. It lists the consumer's dispute statements for the account's institution inside the report window, as `/cra/check_report/base_report/get` already does, and is `[]` when there are none.
- [Breaking] Add the `/cra/report/get` Item and account types `CraReportGetIncomeInsightsItem`, `CraReportGetIncomeInsightsAccount`, `CraReportGetIncomeCompleteItem`, `CraReportGetIncomeCompleteAccount`, `CraReportGetLendScoreCompleteItem`, `CraReportGetLendScoreCompleteAccount`, `CraReportGetHomeLendingItem` and `CraReportGetHomeLendingAccount`, replacing `CraReportGetBaseItem`, `CraReportGetBaseAccount`, `CraReportGetEnrichedItem` and `CraReportGetEnrichedAccount`.

### 2020-09-14_1.804.0

- [Breaking] Rename `other` to `other_expenditure` in the Asset Report `ExpenditureInsights` to match API behavior. `other_expenditure` is what the API returns; `other` was never set.
- [Breaking] Add `monthly_average` to `AmountWithCurrencyWithMonthlyAverage`, use it for `total_income` in `IncomeInsights`, and add `monthly_summaries` to `ExpenditureSummary`, to match API behavior: Asset Reports with account insights already return these fields.
- [Breaking for Go] Mark `investments` in `AccountAssets`, and `location` and `payment_meta` in `AssetReportTransaction`, nullable so generated Go clients represent them as optional pointers. They're left out when the report has no investment data or no insights, and are never `null`.
- [Breaking for Go] Mark `holdings`, `securities` and `transactions` in `AssetReportInvestments` required to match API behavior: they're always returned, as `[]` when empty.
- [Breaking for Go] Mark `institution_price`, `institution_value` and `quantity` in `AssetReportInvestmentHolding`, `amount`, `name`, `price`, `quantity`, `type` and `subtype` in `AssetReportInvestmentTransaction`, and `name` in `AssetReportTransaction` nullable to match API behavior: they're `null` when the institution doesn't provide them.
- [Breaking for Go] Add `name` to `AssetReportInvestmentHolding`: the security's name, which the API already returns.
- [Breaking for Go] Mark `transaction_type` in `AssetReportTransaction` nullable to match API behavior: Asset Reports with insights return `null` when a transaction has no type.

### 2020-09-14_1.803.1

- Add `whop` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Whop integration.

### 2020-09-14_1.803.0

- (pre-release) Add `cra_home_lending_voa` to `cra_report_parameter` on `/link/token/create` and to `/cra/report/create` and `/cra/report/get`, with support for the `VOA` and `EMPLOYMENT_REFRESH` report formats.
- [Breaking for Go] Mark `institution_price`, `institution_value` and `quantity` in `Holding` nullable to match API behavior: they can be `null`.
- [Breaking for Go] Mark `tax_lots` in `Holding` required to match API behavior: it's always returned, as `[]` when there are no lots.
- [Breaking for Go] Mark `name`, `quantity`, `amount`, `price`, `type` and `subtype` in `InvestmentTransaction` nullable to match API behavior: they're `null` when the institution doesn't provide them.

### 2020-09-14_1.802.4

- Document `SANDBOX_ITEM_EXPIRED` as an `error_code_reason`. In Sandbox, an Item past its 30-day lifetime returns `ITEM_LOGIN_REQUIRED` with this reason.

### 2020-09-14_1.802.3

- Add `money market fund` to the possible `subtype` values for investment securities. Plaid now returns most money market funds with subtype `money market fund` instead of `mutual fund` or `other`; their `type` doesn't change.

### 2020-09-14_1.802.2

- Add `GENERAL_PURPOSE` and `AUTO_LOAN` to `LimitedPurposeType`. `account_filters.depository.limited_purpose_types` may be omitted or empty when `limited purpose checking` is in the depository subtypes, which connects only `GENERAL_PURPOSE` limited purpose checking accounts; `GENERAL_PURPOSE` accounts may be connected with any `limited_purpose_types` value.

### 2020-09-14_1.802.1

- Add `affina` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Affina integration.

### 2020-09-14_1.802.0

- [Breaking] `/business_verification/create` and `/business_verification/get`: a single nullable industry prediction is returned under `business_verification.business_details.industry.classification`. The old `risk_check.industry_prediction` field has been removed. `business_verification.score` can be null when classification is available without a business search result.

### 2020-09-14_1.801.0

- [Breaking] Website analysis and industry classification are now opt-in for new Business Verifications. Set `options.include_website_analysis` and `options.include_industry_classification` to `true` in `/business_verification/create` to enable them; omitted or `null` values disable the checks. Website analysis requires `business.website`. The create and get responses include `requested_checks` with the saved settings. Existing verifications retain their saved behavior.

### 2020-09-14_1.800.0

- [Breaking for Go] Mark `name`, `doc_id` and `doc_type` in `DocumentMetadata` required to match API behavior: `/income/verification/paystubs/get` and `/income/verification/taxforms/get` always return them. `name` and `doc_id` are `""` when empty, and `doc_type` is `DOCUMENT_TYPE_UNKNOWN` when the type is unknown.
- Add `DOCUMENT_TYPE_UNKNOWN` to `DocType`. `/income/verification/paystubs/get` and `/income/verification/taxforms/get` already return it when the document type is unknown.

# 51.0.0
- Version 51 introduces a new SDK, with the previous SDK available through the `plaid/legacy` entry point. See the [migration guide](MIGRATION.md) for upgrade instructions.
- Updating to OAS 2020-09-14_1.799.0

## OpenAPI Schema Changes
### 2020-09-14_1.799.0

- [Breaking for Go] Mark `institution_data`, `account_filters` and the `depository`, `credit`, `loan` and `investment` filters in the `/link/token/get` `metadata` nullable. API responses don't change: they're still left out when the Link token was created without them.

### 2020-09-14_1.798.0

- (pre-release) `/business_verification/create` accepts optional `business.tin` and `business.officers`. `/business_verification/create` and `/business_verification/get` return them in `search_terms`, and add `business_verification.tin` with a `summary` and `tin_type`, `business_verification.officers`, and `business_verification.registered_agent`. `tin_type` is `null` when no TIN was checked.

### 2020-09-14_1.797.0

- (pre-release) `/business_verification/create` and `/business_verification/get`: rename `kyb_check` to `business_verification` and its schema `BusinessKYBCheck` to `BusinessVerificationCheck`. `digital_presence_check.website_analysis.website_build_status` can now be `null` when the build status could not be determined. In `/business_verification/create`, `business`, `business.name`, and `business.address` are now required, matching the existing validation.

### 2020-09-14_1.796.1

- Make `/user/transfer/limits/get`, its request and response schemas, and the optional `user_id` field on `/transfer/authorization/create` visible in documentation.

### 2020-09-14_1.796.0

- [Breaking for Go] Mark `primary` and `detailed` in `CreditCategory` nullable to match API behavior. This applies everywhere `credit_category` is returned: `/asset_report/get`, `/cra/check_report/base_report/get`, `/cashflow_report/transactions/get` and `/cra/report/get`. API responses don't change: Base Report transactions already return `null` when the category is empty, and `/cra/report/get` when it's missing.

### 2020-09-14_1.795.1

- Add `has_perpetual_otp` to the custom Sandbox user configuration, for testing Items at institutions that require multi-factor authentication at every login.
- Correct the description of `apy` in the custom Sandbox user configuration: when it's omitted, savings, money market, CD, cash management, and HSA accounts report a generated APY.

### 2020-09-14_1.795.0

- [Breaking for Go] Mark `item_logins` in the institution `status` object required to match API behavior: `/institutions/get` and `/institutions/get_by_id` always return it when `include_status` is true, as `null` when there isn't enough data. The Go `NewInstitutionStatus` constructor now takes `itemLogins`.

### 2020-09-14_1.794.0

- [Breaking for Go] Mark `origination_account_id` in `BankTransfer` nullable to match API behavior: `/bank_transfer/create`, `/bank_transfer/get` and `/bank_transfer/list` return `null` for transfers without an origination account. The `/processor/bank_transfer/create` response uses the same object.
- [Breaking for Go] Mark `description` in `BankTransferFailure` nullable. API responses don't change: it's still returned as a string, `""` when a failure has a return code but no description.

### 2020-09-14_1.793.1

- In the custom Sandbox user configuration, `inflow_model.statement_day_of_month` also accepts a quoted number such as `"15"`, as sent by configs built with client libraries generated before 1.776.0, which typed the field as a string.

### 2020-09-14_1.793.0

- Remove the unreleased, hidden `investments` field from the account schema for `/cra/check_report/base_report/get` while its schema is finalized. The field was never returned by the API.

# 50.0.0
- Updating to OAS 2020-09-14_1.792.1

## Breaking changes in this version

- [BREAKING] Remove `v1.0` from `PlaidLendScoreVersion`, used by `lend_score_version` on `/cra/check_report/create`, `/cra/check_report/lend_score/get`, and `/link/token/create`. The API no longer accepts `v1.0`; use `LS1` instead.

## OpenAPI Schema Changes
### 2020-09-14_1.792.1

- Document how the primary account fields in `/cra/report/get` are computed: `primary_account_count` in each product's `metadata` is based on a report-level view of the user's transaction history, and the Base Report account attribute `is_primary_account` is based on an Item-level view.

### 2020-09-14_1.792.0

- Add hidden optional `exclude_transactions` to `cra_options.base_report` in `/link/token/create` and `base_report` in `/cra/check_report/create` for Base Reports retrieved via `/cra/check_report/base_report/get`.

### 2020-09-14_1.791.0

- Add optional `secondary_device_data` to `/protect/client/session/update` for additional sealed device data collected by the Protect SDK.

### 2020-09-14_1.790.0

- (pre-release) `/business_verification/create` and `/business_verification/get`: `risk_check.score` and `digital_presence_check.score` can now be `null` when a score is unavailable, including when a check could not complete its assessment.

### 2020-09-14_1.789.3

- Accept `ACCOUNT_REVIEW_NON_CREDIT` and `SECONDARY_INVESTOR` as `consumer_report_permissible_purpose` values when retrieving a Servicing report by `report_id` on `/cra/check_report/base_report/get` and `/cra/check_report/income_insights/get`, and on the deprecated `/cra/monitoring_insights/get`.
- Add `SECONDARY_INVESTOR` to `consumer_report_permissible_purpose` for `/link/token/create` and `/cra/check_report/create`.
- Document the existing `INSURANCE_UNDERWRITING` value of `consumer_report_permissible_purpose` for `/link/token/create` and `/cra/check_report/create`.

### 2020-09-14_1.789.2

- Add `cra_lend_score_complete` and `cra_income_complete` to the `Products` enum.

### 2020-09-14_1.789.1

- Add examples to every product schema returned by `/cra/report/get`. The wire format is unchanged.

### 2020-09-14_1.789.0

- [Breaking] Remove `v1.0` from `PlaidLendScoreVersion`, used by `lend_score_version` on `/cra/check_report/create`, `/cra/check_report/lend_score/get`, and `/link/token/create`. The API no longer accepts `v1.0`; `v1.0` is an unsupported beta version, `LS1` should be used instead.

### 2020-09-14_1.788.1

- Document the LendScore error codes in `/cra/report/get`. When a consumer does not meet a LendScore eligibility requirement, `scores[].error_code` and the LendScore product's `errors` name the unmet requirement, such as `INSUFFICIENT_TRANSACTION_HISTORY_30D` or `INSUFFICIENT_INFLOW_TRANSACTIONS_30D`.

### 2020-09-14_1.788.0

- Add required, nullable `institution_id` to `/payment_initiation/payment/get`, containing the Plaid institution ID of the end user's financial institution from which the payment was initiated. The value is `null` when the institution is not known, for example when the end user has not linked an account, and a later request may return a value. The field is returned only by `/payment_initiation/payment/get`, not by `/payment_initiation/payment/list`. Until the field is generally available, it is not described in the documentation and is `null` unless it has been enabled for your client.

### 2020-09-14_1.787.0

- Add an optional `investments` field to the account schema for `/cra/check_report/base_report/get`, including holdings, securities, and investment transactions. The field is initially hidden from documentation. It may be omitted when recent investment data was unavailable at report generation. Monitoring Insights does not return this field.

### 2020-09-14_1.786.0

- Add `/user/transfer/limits/get` to retrieve a user's Guaranteed ACH limits under `guarantee_limits`, with dollar amounts formatted as two-decimal strings and ISO currency codes. The endpoint is hidden from public documentation until it is generally available.

### 2020-09-14_1.785.2

- Document the Home Lending product (`cra_home_lending`) in `/cra/report/create`, `/cra/report/get`, and the `cra_report_parameter` object of `/link/token/create`, including an example of its `/cra/report/get` response.

### 2020-09-14_1.785.1

- Document `paired_item_id` on the `Item` object in the API reference. The field was previously available in the schema and client libraries but hidden from the docs while in beta.

### 2020-09-14_1.785.0

- Add schema support for optional, nullable `holder_category` on accounts in `/cra/check_report/base_report/get` and `/cra/monitoring_insights/get`. The field is hidden from documentation pending implementation.

### 2020-09-14_1.784.0

- Add `cra_report_results` to the `results` object of `/link/token/get`, containing the `report_id` of the Plaid Check report for the Link session.

### 2020-09-14_1.783.0

- Add the hidden optional `investments.async_update` field to `/link/token/create`. When `true` and `investments` is in `products`, Link pulls 30 days of investment transactions and Plaid pulls the full history after Link, firing an `INVESTMENTS_TRANSACTIONS` `HISTORICAL_UPDATE` webhook when it is available.

### 2020-09-14_1.782.4

- Investment accounts in `/cra/check_report/verification/get` and their corresponding account pages in `/cra/check_report/verification/pdf/get` may be excluded when recent investment data was unavailable at report generation.
- When recent investment data is unavailable at report generation, `/cra/check_report/freddie_mac/get` retains the investment account. Its holdings array is empty, and its transactions array contains no investment transactions. Its asset details do not include holdings-derived balances, `AssetRetirementIndicator`, or `AssetEmployerSponsoredIndicator`. Current and available balances remain included.

### 2020-09-14_1.782.3

- Accept `INSURANCE_UNDERWRITING` as a `consumer_report_permissible_purpose` for the `DECISIONING` decision stage on `/cra/report/create`, `/cra/report/get`, and the `cra_report_parameter` object of `/link/token/create`.

### 2020-09-14_1.782.2

- Clarify Investments Move fallback defaults. Masked Number Match and Stated Account Number default to `true` when omitted, while Manual Entry defaults to `false`. Earlier Ruby and Java client library releases may serialize omitted Masked Number Match and Stated Account Number fields as `false`; upgrade to the next release generated from this specification or set these fields explicitly to guarantee a specific behavior.

### 2020-09-14_1.782.1

- Allow `/link/token/get` to be called with an OAuth2 access token that carries the new `link:read` scope, including a delegated access token. A delegated caller receives a delegate-specific view of the session that omits the customer's public token, user ID, Link configuration, events, and accounts. The existing `client_id` and `secret` authentication continues to work.

### 2020-09-14_1.782.0

- Add optional, nullable `client_user_id` support to `/protect/report/create`. It is mutually exclusive with a nonempty `user_id`.
- [Breaking for Go] Mark `/protect/report/create`'s optional `user_id` nullable so null and omission have the same meaning. Use the generated setter instead of assigning the field directly.

### 2020-09-14_1.781.0

- Add optional `user_id` to `/transfer/authorization/create` to identify the Plaid user associated with the transfer's Item. The field is hidden from public documentation until it is generally available.

### 2020-09-14_1.780.0

- [Breaking for Go] Preserve arbitrary JSON value types in the Protect `fraud_attributes` maps, the `/protect/compute` `attributes` map, and the partner end customer `product_statuses` map in generated client libraries.

### 2020-09-14_1.779.0

- Add granular SSA name, date of birth, SSN, and other match results to `kyc_check.id_number.ssa_verification` in Identity Verification responses.

### 2020-09-14_1.778.2

- Add `stripe` to the `processor` enum on `/processor/token/create` for the Stripe processor-token integration. The Stripe bank-account-token endpoint remains available.

### 2020-09-14_1.778.1

- Correct descriptions that disagreed with API behavior: `/link/token/create` returns `INVALID_PRODUCT` when a product isn't enabled in every listed country; `/transfer/authorization/create` requires a complete `user.address` for `rfp` transfers and limits each word of `wire_details.message_to_beneficiary` to 35 characters; the `NSF` decision rationale also covers insufficient Plaid Ledger or prefunded balances; `sweep_status` is `null` only for credits funded from a prefunded balance, and transfers cancelled, failed, or returned before sweeping stay `unswept`; on refund and `funds_available` events, `transfer_amount` is the event amount rather than the original transfer amount; `/identity/match` doesn't fail on invalid phone numbers; Signal no longer returns an Addendum error for `user` and `device` fields; and the `total_investment_transactions` array name.
- Link `/user/products/terminate` to the subscription fee billing docs for when billing ends.
- Add the missing descriptions for `name`, `official_name`, `mask`, and `verification_name` on the account objects returned by Identity, Identity Match, and Investments endpoints.
- Correct the `income_insights_version` description: set it to `II2`; a version set in an earlier call is not reused.

# 49.0.0
- Updating to OAS 2020-09-14_1.778.0

## Breaking changes in this version

- [BREAKING] Correct Asset Report investment data to match API behavior: remove `cost_basis` from holdings, and move `vested_quantity` and `vested_value` from investment transactions to holdings as nullable fields.
- [BREAKING] Correct the capitalization of the enum values in the Auth and Identity `DEFAULT_UPDATE` webhooks to match the values the API sends.
- [BREAKING] Correct Sandbox enum values to match the values the API accepts: replace `VERIFICATION_STATUS_PENDING_APPROVAL` with `VERIFICATION_STATUS_DOCUMENT_REJECTED` in `/sandbox/income/fire_webhook`, and remove `PRODUCT_GENERATION_ERROR` from `/sandbox/cra/servicing/simulate`.
- [BREAKING] Remove `/sandbox/transfer/repayment/simulate` and `/beta/transactions/v1/enhance` from the specification to match the API, which no longer serves either endpoint.
- [BREAKING] Correct field types in the custom Sandbox user configuration (`UserCustomPassword`) to match what the Sandbox accepts. Client library models for these objects change type:
  - `version` is an integer, `1` or `2`.
  - `holdings` and `investment_transactions` on an `override_accounts` entry are arrays.
  - W2 amounts, including `box_12` and `state_and_local_wages` amounts, and `tax_year` in `income.w2s` are numbers, and `statutory_employee`, `retirement_plan`, and `third_party_sick_pay` are booleans.
  - `liability.sequence_number` is a number, and `liability.servicer_address` is a flat address with `street`, `city`, `region`, `postal_code`, and `country`, without the `primary` and `data` wrapper.
  - `inflow_model.payment_day_of_month` and `inflow_model.statement_day_of_month` take a whole number from 1 to 28 or the string `last`.
  - The credit APR fields and the student loan `nominal_apr` take a value from 0 to 100, and `interest_capitalization_grace_period_months` is a non-negative integer.
  - Remove `pay_frequency` from paystub `pay_period_details`. The Sandbox never read it.
- [BREAKING] In the custom Sandbox user configuration, mark as required only the fields the Sandbox requires: `type` and `subtype` on each account override; `type` on `mfa`, `liability`, and `inflow_model`; `names` on `identity`; `primary`, `data.city`, `data.street`, and `data.country` on each `identity.addresses` entry; `city`, `street`, and `country` on `liability.servicer_address`; and `currency` on a holding's or investment transaction's `security`. All top-level fields and all `meta` fields are optional.
- [BREAKING] Remove `primary_account`, `identity_match`, and `owners` from the accounts in the `cra_income_insights` product's `items` on `/cra/report/get`; Income Insights never populates them. Products that return identity data keep those fields.
- [BREAKING] Remove the public `options` object from `cra_home_lending` products on `/cra/report/create` and `cra_report_parameter.products` on `/link/token/create`, including the unsupported `reports_requested` and `employment_refresh_options` fields and their unused component schemas. Home Lending accepts no configuration today; omit `options`.
- [BREAKING] Require `scope` and `decision_stage` in `cra_report_parameter` on `/link/token/create`, matching `/cra/report/create`. Only `CLIENT_USER` is supported for `scope` on `/link/token/create`.
- [BREAKING] Require `scope` on `/cra/report/create`.

## OpenAPI Schema Changes
### 2020-09-14_1.778.0

- [Breaking for Go] Correct Payment Initiation institution metadata to match API behavior: `maximum_payment_amount` is no longer required, and `valid_standing_order_intervals` is nullable.
- Add enum values that the API already returns or accepts: `BLOCKED` for wallet status; `CRA_REPORT_ERROR` and `CRA_PARTNER_INSIGHTS_ERROR` for error type; `IDENTITY` for the `/sandbox/item/fire_webhook` webhook type; and `sweep.funds_available` for `/sandbox/transfer/ledger/deposit/simulate`.

### 2020-09-14_1.777.0

- Add LendScore Complete (`cra_lend_score_complete`) and Income Complete (`cra_income_complete`) response entries to `/cra/report/get`. LendScore Complete bundles LendScore with the Cashflow Insights and Network Insights attributes it was computed from; Income Complete bundles Income Insights. Both products return the Items and accounts used to generate them.

### 2020-09-14_1.776.0

- Document the `loan` and `line_of_credit` liability types for custom Sandbox accounts with their override fields, and `last_statement_balance` for `credit` liabilities.

### 2020-09-14_1.775.1

- Document the Qualify product (`cra_qualify`) in the `/cra/report/get` request and response.

### 2020-09-14_1.775.0

- Add the Base Report product (`cra_base_report`) to the `/cra/report/get` response. It returns the report's Items and accounts with balances, transactions, owners, primary account attributes, and identity match scores.

### 2020-09-14_1.774.0


### 2020-09-14_1.773.0

- Add `items` to the `cra_income_insights` and `cra_home_lending` products in the `/cra/report/get` response, listing the Items and accounts used to generate each product.

### 2020-09-14_1.772.0


### 2020-09-14_1.771.1

- Allow `/user/update` to be called with an OAuth2 access token that carries the `user:write` scope, including a delegated access token. The existing `client_id` and `secret` authentication continues to work.

### 2020-09-14_1.771.0

- Add `include_identity_match` to `/cra/report/create` and to `cra_report_parameter` on `/link/token/create`, which opts the report into including Identity Match results. Defaults to `false`.

### 2020-09-14_1.770.0

- Add LendScore Complete (`cra_lend_score_complete`) and Income Complete (`cra_income_complete`) to the `products` unions of `/cra/report/create`, `/cra/report/get`, and `cra_report_parameter` on `/link/token/create`. LendScore Complete bundles LendScore with the Cashflow Insights and Network Insights attributes it was computed from and accepts the same `variants` option as `cra_lend_score`; Income Complete bundles Income Insights and accepts the same `income_insights_filter` option. Both products return the Items and accounts used to generate them.

### 2020-09-14_1.769.0

- Add `description` and `transactions` to each `income_streams` entry of the Income Insights product on `/cra/report/get`. Both are populated only when the report `scope` is `CLIENT_USER`; otherwise `description` is `null` and `transactions` is empty.

### 2020-09-14_1.768.2

- Update the `/cra/report/get` response example to use the `EXTENSION_OF_CREDIT` permissible purpose and to show LendScore (`cra_lend_score`), Cash Flow Insights (`cra_cashflow_insights`), and Network Insights (`cra_network_insights`) `V2` entries, and update the `/cra/report/create` response and `CRA_REPORT_READY` webhook examples to describe a separate report in which Base Report and Income Insights are generated and LendScore `V2` fails.
- On `/cra/report/create` and `/cra/report/get`, list only the `decision_stage` values and `consumer_report_permissible_purpose` values that the `decision_stage` description allows, including `INSURANCE_UNDERWRITING`.

### 2020-09-14_1.768.1

- Add `anchorage` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Anchorage Digital integration.

### 2020-09-14_1.768.0

- Add the hidden optional `institution_data.institution_id` field to `/link/token/create`, also returned in `/link/token/get` metadata, to highlight an institution in Link by its Plaid institution ID.

### 2020-09-14_1.767.2

- Require `GENERALIST` in the `cra_lend_score` version `V2` `options.variants` on `/cra/report/get`, `/cra/report/create`, and `cra_report_parameter` in `/link/token/create` whenever variants are specified. Omitting or leaving `variants` empty still selects `GENERALIST`.

### 2020-09-14_1.767.1

- Document the optional `user_attributes` object on `/transfer/authorization/create`, with `account_created_time` and `successful_payment_count`. Request and response shapes are unchanged.

### 2020-09-14_1.767.0

- Add `variants` to the `cra_lend_score` options on `/cra/report/create` and on `cra_report_parameter` in `/link/token/create`, selecting which LendScore V2 variants to generate.

### 2020-09-14_1.766.3

- Update Transactions descriptions to include loan accounts beyond mortgage and student loan accounts.

### 2020-09-14_1.766.2

- Publicly document `/identity/match/list`, which returns a paginated history of Link-originated Identity Match attempts. Access requires Identity Match and separate enablement for this endpoint.

### 2020-09-14_1.766.1

- `/protect/compute` may return `SESSION_NOT_READY` for device-session models until the Protect SDK has delivered device data for the session.

### 2020-09-14_1.766.0

- Add `kyc_check.id_number.ssa_verification` with the SSA match result and `is_deceased` status in Identity Verification responses.

### 2020-09-14_1.765.6

- Add `investment_account_type_count` to the Credit Profile and Income Insights report metadata on `/cra/report/get`, so every CRA report metadata object reports the number of investment accounts alongside the depository, credit, and other counts.

### 2020-09-14_1.765.5

- Add `/beta/cash_advance/income_insights/v1/get`, which returns a user's top income streams, ranked by historical net monthly income, and the next payment of the highest-ranked stream. The endpoint is hidden from public documentation during beta.

### 2020-09-14_1.765.4

- Clarify that `/user/products/terminate` removes Items containing Financial Management products and also removes the user when every associated Item contains a Financial Management product.

### 2020-09-14_1.765.3

- Temporarily remove `/transfer/return/recover` from public API documentation while the broader Guarantee documentation is being developed. The endpoint remains available in the API and client libraries.

### 2020-09-14_1.765.2

- Describe `/cra/report/create`, `/cra/report/get`, and the `CRA_REPORT` webhooks in terms of Consumer Reports, and list the accepted products on the `products` fields of `/cra/report/create`, `/cra/report/get`, and `cra_report_parameter`.
- Document how `scope` determines the Items used by `/cra/report/create`, and the permissible purposes allowed for each `decision_stage`.
- Describe `other_account_type_count` the same way on every CRA report metadata object: the number of accounts that are neither depository, credit, nor investment.
- Document that `/cra/report/get` callers should omit `report_id` when retrieving a report without a prior `/cra/report/create` or `/link/token/create` request, and omit LendScore `options` when retrieving a report generated by either.

### 2020-09-14_1.765.1


### 2020-09-14_1.765.0

- Add `paired_account_id` to the `Account` object. For accounts on Items created as part of a hybrid flow with both Plaid Inc and Plaid Check products, this is the `account_id` of the account that represents the same financial institution account on the paired Item. It is only returned for accounts on Items that have a paired Item, and is `null` when Plaid could not match the account to one on the paired Item.

### 2020-09-14_1.764.4


### 2020-09-14_1.764.3

- Add OAuth2 as an authentication option for the Support API endpoints (`/beta/issues/v1/*`), callable with a bearer token carrying the new `issues:read` (`/beta/issues/v1/get`, `/match`) or `issues:write` (`/beta/issues/v1/subscribe`, `/unsubscribe`) scope. Existing `client_id`/`secret` authentication is unchanged.


### 2020-09-14_1.764.2

- Declare `minimum: 0` on `days_requested` for `/cra/report/create`, matching `cra_report_parameter` on `/link/token/create`, so negative values are rejected.

### 2020-09-14_1.764.1

- Document the `loan` and `line_of_credit` liability objects on `/liabilities/get`, including the client library versions required to receive the new fields and expanded loan subtype values. Supported loan subtypes are `auto`, `commercial`, `commercial line of credit`, `consumer`, `home equity`, `home equity loan`, `line of credit`, `loan`, `mortgage`, and `student`.
- Document that `home equity loan` is normalized to `loan` and `commercial line of credit` is normalized to `line of credit` in plaid-go versions earlier than 10.1.0, plaid-java versions earlier than 44.0.0, plaid-python versions earlier than 8.3.0, and plaid-ruby versions earlier than 14.4.0.

### 2020-09-14_1.764.0

- Add Network Insights (`cra_network_insights`) and Cashflow Insights (`cra_cashflow_insights`) response entries to `/cra/report/get`. Each response entry returns the product's `metadata`, `attributes`, and `errors`.

### 2020-09-14_1.763.2

- Internal changes only.

### 2020-09-14_1.763.1

- Describe `version` on the product entries of the `CRA_REPORT` webhooks as a `CraProductVersion`, matching the `/cra/report/create` and `/cra/report/get` product schemas. The wire type is unchanged.

### 2020-09-14_1.763.0

- Add LendScore V2 variant selection and per-variant report results to the CRA `/cra/report/get` schemas.

### 2020-09-14_1.762.1

- Document `report_id`, `client_report_id`, and `client_user_id` on `/cra/report/get`.

# 48.0.0
- Updating to OAS 2020-09-14_1.762.0

## Breaking changes in this version

 - [BREAKING] Remove the deprecated `/link_delivery/create` and `/link_delivery/get` methods and their models. Use `/link/token/create` with `hosted_link` to create Hosted Link sessions.
 - [BREAKING] Remove the unlaunched `charge card` and `installment` account subtype enum values, and the never-populated `fund fee`, `loan payment`, and `rebalance` investment transaction subtype enum values. Remove references to those enum members when upgrading.
 - [BREAKING] `CHECK_REPORT_FAILED` and `USER_CHECK_REPORT_FAILED` webhook models now require `error`, `repairable_items`, and `failed_products`; update any manually constructed instances accordingly. Empty item/product lists are returned as `[]`.
 - [BREAKING for TypeScript] `street` on `AddressData`, `AddressDataNullable`, `AddressDataNotRequired`, and `AddressDataNullableNoRequiredFields` now permits `null` (OAS 2020-09-14_1.745.2). Handle `null` wherever code previously expected a string; required fields are now `string | null` and optional fields are `string | null | undefined`.

## OpenAPI Schema Changes
### 2020-09-14_1.762.0

- Add the `CRA_REPORT_READY` webhook, fired when generation finishes for a CRA report requested via `/cra/report/create` or a Link session configured with `cra_report_parameter`. `successful_products` and `failed_products` list which products were generated, and `error_code`, a `CraReportErrorCode` enum, is populated when every product failed.

### 2020-09-14_1.761.0

- Add `cra_lend_score` to `/cra/check_report/pdf/get` to include LendScore in the PDF alongside the required Base Report.

### 2020-09-14_1.760.1

- `/sandbox/item/fire_webhook` accepts an optional `options.new_transactions` count for the `TRANSACTIONS` `DEFAULT_UPDATE` webhook, which previously always reported 0. The `SYNC_UPDATES_AVAILABLE` webhook it fires now derives `initial_update_complete` and `historical_update_complete` from the Item instead of always sending `true`.

### 2020-09-14_1.760.0

- Document `/cra/report/get`, which retrieves a CRA report's products for a user.
- Add `cra_base_report`, `cra_lend_score`, `cra_cashflow_insights`, and `cra_network_insights` to the `/cra/report/get` request `products` union, matching the products `/cra/report/create` accepts.

### 2020-09-14_1.759.0

- Internal changes only.

### 2020-09-14_1.758.1

- Point the documentation links for the `/cra/check_report/*`, `/cra/servicing/subscription/*`, and `/cra/monitoring_insights/*` endpoints at the legacy Plaid Check reference page, which now hosts their documentation.

### 2020-09-14_1.758.0

- Add the optional `cra_report_parameter` object to `/link/token/create`. It configures Plaid Check products for the Link session with the same parameters and `products` entries as `/cra/report/create`.

### 2020-09-14_1.757.2

- Correct the `date_transacted` description for transactions in a custom Sandbox user's `override_accounts`: pending status is decided by `date_posted`, not `date_transacted`.

### 2020-09-14_1.757.1

- `/sandbox/transactions/create` now works on every Sandbox Item, not only those created with `user_transactions_dynamic`. Previously a call on any other Item returned a 200 and the transactions never appeared. It also accepts dates up to 730 days in the past instead of 14.

### 2020-09-14_1.757.0

- Add the hidden `idv_session_status` and `link_session_id` fields to `/user_account/session/get`. IDV status is optional and omitted when disabled or unavailable; when available in Sandbox, it reflects the simulated Identity Verification session.

### 2020-09-14_1.756.1

- Allow `/cra/report/get` to be called with an OAuth2 access token that carries the `cra:read` scope, including a delegated access token. The existing `client_id` and `secret` authentication continues to work.

### 2020-09-14_1.756.0

- Add `/cra/report/create` for generating a CRA Report for a user. Each entry in the required `products` array is a `CraReportProduct` that names a Plaid Check product and its `version`, with optional product-specific `options`. The request also requires a `decision_stage` and a `consumer_report_permissible_purpose`, and the response returns the `report_id` of the report being generated.

### 2020-09-14_1.755.0

- Internal changes only.

### 2020-09-14_1.754.1

- Document Haitian Creole (`ht`) as a supported Link language.

### 2020-09-14_1.754.0

- Add the optional `user_attributes` object to `/transfer/authorization/create`, with `account_created_time` for when the end user created their account on the customer's platform and `successful_payment_count` for their lifetime count of successful payments there. The object is hidden from public documentation until it is generally available.

### 2020-09-14_1.753.2

- `/sandbox/transactions/create` accepts an optional `account_id` on each transaction so rows can target any account on the Item, as returned by `/accounts/get`. Without it, rows go to the Item's checking account. Rows that target a student loan account return `INVALID_ACCOUNT_ID`.

### 2020-09-14_1.753.1

- Add `/protect/cash_advance/feedback/upload`, which accepts a `multipart/form-data` CSV of cash advance decision or repayment feedback for asynchronous processing and returns an `upload_id`. Each row is equivalent to one call to `/protect/cash_advance/decision/create` or `/protect/cash_advance/repayment/create`.

### 2020-09-14_1.753.0

- [Breaking] Remove the deprecated `/link_delivery/create` and `/link_delivery/get` endpoints and their request, response, and supporting schemas. The generated client-library methods `linkDeliveryCreate` and `linkDeliveryGet` and their model classes are removed along with them, so upgrading to this version is a compile break for any integration that still references them. Use `/link/token/create` with the `hosted_link` object to create Hosted Link sessions.

### 2020-09-14_1.752.6

- Rewrite the `/beta/webhook_events/list` description.

### 2020-09-14_1.752.5

- Clarify that `failure_reason.description` describes the reason for a transfer adjustment event.

### 2020-09-14_1.752.4

- Allow `/transactions/sync` to be called with an OAuth2 access token that carries the new `transactions:read` scope, including a delegated access token. The existing `client_id` and `secret` authentication continues to work.

### 2020-09-14_1.752.3

- Allow `/auth/get` to be called with an OAuth2 access token that carries the new `auth:read` scope, including a delegated access token. The existing `client_id` and `secret` authentication continues to work.
- Allow `/accounts/balance/get` to be called with an OAuth2 access token that carries the new `accounts:read` scope, including a delegated access token. The existing `client_id` and `secret` authentication continues to work.
- Allow `/identity/get` to be called with an OAuth2 access token that carries the new `identity:read` scope, including a delegated access token. The existing `client_id` and `secret` authentication continues to work.
- Allow `/item/get` to be called with an OAuth2 access token that carries the `item:read` scope, including a delegated access token. The existing `client_id` and `secret` authentication continues to work.

### 2020-09-14_1.752.2

- Add OAuth2 as an authentication option for `/item/public_token/exchange`, callable with a bearer token carrying the new `item:write` scope. Existing `client_id`/`secret` authentication is unchanged.

### 2020-09-14_1.752.1

- Add `adjustment` to `TransferEventType` for adjustments due to rare activity, such as a dishonor. The `event_amount` field indicates the amount adjusted: positive amounts credit the ledger, and negative amounts debit the ledger.

### 2020-09-14_1.751.1

- Update documentation `/beta/webhook_events/list`.

### 2020-09-14_1.751.0

- Add `paired_item_id` to the `Item` object. For Items created as part of a hybrid flow with both Plaid Inc and Plaid Check products, the `paired_item_id` will indicate the Plaid Check Item that corresponds to a given Plaid Inc Item, or vice versa. It is `null` for Items that have no pairing.

### 2020-09-14_1.750.1

- Add OAuth authentication with the `cra:read` scope to `/cra/check_report/verification/get` and `/cra/check_report/verification/pdf/get`.

### 2020-09-14_1.750.0

- Add optional `language` to `/identity_verification/create` to select the starting language for an identity verification session.

### 2020-09-14_1.749.0

- Add `connection_availability` to the `Institution` object returned by `/institutions/get`, `/institutions/get_by_id`, and `/institutions/search`. It is `NOT_SUPPORTED` when Plaid does not support new connections to the institution, which can only occur on `/institutions/get_by_id`, and `SUPPORTED` otherwise. Also document that `/institutions/get_by_id` still returns such institutions while `/institutions/get` and `/institutions/search` omit them.

### 2020-09-14_1.748.2

- Add `roll_dates_forward` to the custom Sandbox user configuration (`UserCustomPassword`). When true, dates are shifted at Item creation so the most recent activity date falls on the creation day.

### 2020-09-14_1.748.1

- Add `bitgo` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the BitGo integration.

### 2020-09-14_1.748.0

- Add `client_user_id` to the `CRA_REPORT_UPDATED` webhook. It is always present and non-empty.

### 2020-09-14_1.747.1

- Add `adyen_ca` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Adyen Canada integration.

### 2020-09-14_1.747.0

- [Breaking] Remove the unlaunched `charge card` and `installment` values from generated account subtype enums. Plaid never returned either value to customers.

### 2020-09-14_1.746.0

- Mark `error`, `repairable_items`, and `failed_products` as required on `CHECK_REPORT_FAILED` and `USER_CHECK_REPORT_FAILED` webhooks. Empty `repairable_items` and `failed_products` lists are now returned as `[]` instead of being omitted.

### 2020-09-14_1.745.2

- Mark `street` as nullable in the `AddressData` schema used by identity responses (`/identity/get`, `/identity/match`, `/processor/identity/get`, and Asset Report identity data). The API already returns `null` for `street` when the institution does not provide a street line for an address; the specification and generated client libraries declared it non-nullable, which caused client-side validation failures on such responses. This brings the specification in line with actual API behavior.

### 2020-09-14_1.745.1

- Document `home equity loan` and `commercial line of credit` in the Accounts account type schema.

### 2020-09-14_1.745.0

- Internal changes only.

### 2020-09-14_1.744.2

### 2020-09-14_1.744.1

### 2020-09-14_1.744.0

- Add `supports_commercial_payment_consents` to `payment_initiation_metadata` on `/institutions/get`, `/institutions/get_by_id`, and `/institutions/search`, indicating whether the institution supports commercial variable recurring payment (cVRP) consents.

### 2020-09-14_1.743.0

- Add the external `event_type`, when available, to `/protect/event/get` responses and document it in `/protect/event/get` and `/protect/user/insights/get` examples.

### 2020-09-14_1.742.1

### 2020-09-14_1.742.0

- Add the `cash_advance_limit` field to `CreditCardLiability` on `/liabilities/get`, hidden from public API docs until GA.

### 2020-09-14_1.741.0

- [Breaking] Remove three never-populated investment transaction subtypes from the `InvestmentTransactionSubtype` enum — `fund fee`, `loan payment`, and `rebalance`. Plaid has never returned any of these values, so no response is affected.
- Deprecate the `stock distribution` investment transaction subtype: it is no longer shown in the API documentation (removed from the `cash` and `fee` transaction type schemas and hidden from the `subtype` value list), and Plaid no longer produces it. The value is retained in the `InvestmentTransactionSubtype` enum for backward compatibility, since historical transactions may still carry it. The "inflow of stock from a distribution" it described is represented by the `transfer` type's `spin off` subtype.

# 47.0.0
- Updating to OAS 2020-09-14_1.740.1

## Breaking changes in this version

 - [BREAKING] `/processor/token/create`: the `processor` enum value `paynote` is replaced by `seamlessach` (SeamlessChex rebranded Paynote to Seamless ACH). Send `seamlessach` instead. The API still accepts `paynote` during a transition period, and processor tokens already issued under `paynote` keep working and do not need to be regenerated.
 - [BREAKING] `/protect/compute`: the generic `cash-advance-onboarding-1.0` and `cash-advance-ongoing-1.0` models are removed. Use the client-scoped model issued for your client: `cash-advance-onboarding-<client>-1.0` or `cash-advance-ongoing-<client>-1.0`.
 - [BREAKING] `/protect/cash_advance/repayment/create`: the repayment status `DELIVERED` is replaced by `PARTIAL_PAYMENT`, which indicates a payment was made but an outstanding balance remains. `amount_paid` is no longer required and is now nullable; it is required only when `status` is `REPAID` or `PARTIAL_PAYMENT`.
 - [BREAKING] `/protect/cash_advance/decision/create`: `is_taken` moves out of the `cash_advance` object to the top level of the request, and the `cash_advance` object schema is renamed from `CashAdvanceDetails` to `CashAdvanceInfo`. A new required `advance_type` field (`FIRST` / `REPEAT`) and an optional non-negative `previous_advance_count` field are added. `is_taken` must be `false` when the decision is `DECLINED`; when `true`, both `client_advance_id` and `cash_advance` are required. `advance_type` is required only when `is_taken` is `true`.
 - [BREAKING] `/protect/event/send`: `protect_session_id` is renamed to `device_session_id`, both at the top level and within `event`.
 - [BREAKING] `/protect/compute`: the `sdk` model inputs object is renamed to `device`, its `sdk_session_id` field is renamed to `device_session_id`, and the `ProtectSDKModelInputs` schema is now `ProtectDeviceModelInputs`.

## OpenAPI Schema Changes
### 2020-09-14_1.740.1

- Added the missing `PRODUCT_GENERATION_ERROR` enum value to `options.error_webhook_code` on `/sandbox/cra/servicing/simulate`. This change brings the OpenAPI specification in line with actual API behavior; the endpoint already accepted the value and emitted it on the resulting `CRA_REPORT_UPDATED` webhook.

### 2020-09-14_1.740.0

### 2020-09-14_1.739.0

- Document `options.transactions.days_requested` on `/sandbox/public_token/create`, which controls how much transaction history the Sandbox Item is created with, matching `transactions.days_requested` on `/link/token/create`. The field was already present in the client libraries; only its documentation visibility changes.
- Deprecate `options.transactions.start_date` and `options.transactions.end_date` on `/sandbox/public_token/create` in favor of `days_requested`, and remove them from the API reference. Both are still accepted and still have no effect on the history available on the Item.

### 2020-09-14_1.738.0

- [Breaking] SeamlessChex has rebranded Paynote to Seamless ACH. On `/processor/token/create`, the `processor` enum value `paynote` is replaced by `seamlessach`. Client libraries no longer expose `paynote` as an enum member, so upgrading to this version requires sending `seamlessach` instead. The API still accepts `paynote` during a transition period, so integrations pinned to an older client library continue to work, but the value is retired and will stop being accepted. Processor tokens already issued under `paynote` keep working and do not need to be regenerated.

### 2020-09-14_1.737.2

- Add `client_user_id` to the `/cra/report/get` response.

### 2020-09-14_1.737.1

- Internal changes only.

### 2020-09-14_1.737.0

- Document the `CRA_REPORT_UPDATED` webhook (`CRA_REPORT` type), fired when a subscribed CRA report is updated. The `successful_products`/`failed_products` fields indicate which products were updated, and `scope` indicates the data the report was computed over.

### 2020-09-14_1.736.3

### 2020-09-14_1.736.2

- [Breaking] Remove the generic `cash-advance-onboarding-1.0` and `cash-advance-ongoing-1.0` models from `/protect/compute`. Cash advance scoring now requires the client-scoped model issued for your client, named `cash-advance-onboarding-<client>-1.0` or `cash-advance-ongoing-<client>-1.0`.

### 2020-09-14_1.736.1

- Hide `/beta/webhook_events/list` from public API docs until GA, and document its errors, mutually exclusive `cursor`/`start_time` behavior, and additional request/response examples. The request/response shapes are unchanged.

### 2020-09-14_1.736.0

- [Breaking] Make `amount_paid` nullable on `/protect/cash_advance/repayment/create`; it is now required only when `status` is `REPAID` or `PARTIAL_PAYMENT`.
- Make `advance_type` optional on `/protect/cash_advance/decision/create`; it is now required only when `is_taken` is `true`.

### 2020-09-14_1.735.0

- [Breaking] Add the required `advance_type` field (`FIRST` / `REPEAT`) and the optional non-negative `previous_advance_count` field to the `/protect/cash_advance/decision/create` request body.
- [Breaking] Replace the `DELIVERED` repayment status with `PARTIAL_PAYMENT` on `/protect/cash_advance/repayment/create`. `PARTIAL_PAYMENT` indicates a payment has been made but an outstanding balance remains.
- [Breaking] Move `is_taken` out of the `cash_advance` object to the top level of the `/protect/cash_advance/decision/create` request. It must be `false` when the decision is `DECLINED`, and when `true` both `client_advance_id` and `cash_advance` are required.
- [Breaking] Rename the `cash_advance` object schema from `CashAdvanceDetails` to `CashAdvanceInfo` on `/protect/cash_advance/decision/create`.

### 2020-09-14_1.734.1

- Add `kikoff_enterprise` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Kikoff Enterprise integration.

### 2020-09-14_1.734.0

- Make `device_data` optional and deprecated on `/protect/client/session/start`. The field remains accepted for backward compatibility.

### 2020-09-14_1.733.0

- Added a `running_balance` field to the Transaction object. It is the balance of the account after that transaction was applied, as reported by the financial institution, and is only present where the institution sends one.

### 2020-09-14_1.732.0

- internal changes only

### 2020-09-14_1.731.0

- Add the optional `holder_category` and `is_verified` fields to the counterparty on `/wallet/transaction/execute`. `holder_category` tells payee verification whether the counterparty is a person or a company, and `is_verified` lets you declare that you have already verified the counterparty so Plaid skips its own payee verification check. Both apply to GBP payouts and remain hidden from public documentation.
- `payee_verification_status` on e-wallet transactions is now also populated for GBP payouts.

### 2020-09-14_1.730.4

- Clarify that client-specific Link session model requests can use a major-version alias and that `/protect/compute` responses return the exact minor version used.

### 2020-09-14_1.730.3

### 2020-09-14_1.730.2

- Hide the `require_extracted_data` field on Protect Link-session model inputs from the public API reference. The request contract is unchanged.

### 2020-09-14_1.730.1

- Noted that `merchant_category_code` on the Transaction object is in beta.

### 2020-09-14_1.730.0

- [Breaking] Renamed the `protect_session_id` field in the request of the deprecated `/protect/event/send` to `device_session_id`, both at the top level and within `event`.
- [Breaking] Renamed the `sdk` model inputs object in the request of `/protect/compute` to `device`, and its `sdk_session_id` field to `device_session_id`. The `ProtectSDKModelInputs` schema is now `ProtectDeviceModelInputs`.

# 46.0.0
- Updating to OAS 2020-09-14_1.729.1

## OpenAPI Schema Changes
### 2020-09-14_1.729.1

- Clarified the description of `merchant_category_code` on the Transaction object. The field is not populated for every transaction.

### 2020-09-14_1.729.0

- Add the private `session_group_id` field to `SESSION_FINISHED` webhook payloads for related Layer sessions.

### 2020-09-14_1.728.2

- Give `cra_income_insights` a typed attributes/metadata schema on `/cra/report/get`, matching `cra_home_lending`. Extract the fields common to every product's metadata into a shared schema, and make `generated_time` and the transaction/income-stream date fields nullable instead of defaulting to the Unix epoch when unset.
- Demote a non-ISO `iso_currency_code` to `unofficial_currency_code` on `cra_home_lending`'s `/cra/report/get` response too, matching the validation already applied to `cra_income_insights`.

### 2020-09-14_1.728.1

- Document that `investment_transactions[].transaction_datetime` defaults its time component to `T00:00:00Z` when the institution provides only a date, and that this does not mean the order was initiated at midnight UTC.

### 2020-09-14_1.728.0

- [Breaking] Remove the `access_token` field from the `/protect/cash_advance/decision/create` and `/protect/cash_advance/repayment/create` request bodies.

- Add `issue_error_type` and `issue_error_code` to beta issue objects so each issue can identify the API error customers may encounter.

### 2020-09-14_1.727.4

- Add `apy` to the account override object on `/sandbox/public_token/create` and `/sandbox/item/reset_login`, allowing a custom Sandbox account to report a specific annual percentage yield.

### 2020-09-14_1.727.3

- Expose the CRA servicing subscription endpoints (`/cra/servicing/subscription/create`, `/cra/servicing/subscription/delete`, `/cra/servicing/subscription/get`, `/cra/servicing/subscription/list`, `/cra/servicing/subscription/update`) and `/sandbox/cra/servicing/simulate` in public documentation, along with their request and response schemas. The `x-private-visibility` and `x-hidden-from-docs` flags set when these endpoints were added pre-GA are removed; their request/response shapes are unchanged.

### 2020-09-14_1.727.2

### 2020-09-14_1.727.1

### 2020-09-14_1.727.0

- Add `loan` and `line_of_credit` liability objects to `/liabilities/get`.
- Add the `installment`, `charge card`, `home equity loan`, and `commercial line of credit` account subtypes.
- Add `penalty_apr` as a credit APR type.

### 2020-09-14_1.726.0

- [Breaking] Remove the `CraProductConfig` union and replace it with `CraSubscriptionProductConfig`, which is discriminated on `product` over the same per-product models. The CRA servicing subscription endpoints that use it remain hidden from public documentation.

### 2020-09-14_1.725.0

- Add per-product CRA product models in two forms: `Cra<Product>ProductConfig`, which carries the product, its version, and the options it is configured with, and `Cra<Product>Product`, which names the product and version alone. Both are collected into the `CraProductConfig` and `CraProduct` unions, discriminated on `product`. No endpoint references them yet.

### 2020-09-14_1.724.0

- Add the hidden `session_group_id` field to Link success metadata for related Layer sessions.

### 2020-09-14_1.723.0

- Add the hidden beta `/beta/issues/v1/list`, `/beta/issues/v1/match`, `/beta/issues/v1/subscribe`, and `/beta/issues/v1/unsubscribe` endpoints for discovering institution issues and managing resolution webhook subscriptions.

### 2020-09-14_1.721.1

- Add `apy` to Account objects when the financial institution provides the annual percentage yield on an interest-bearing deposit account.

### 2020-09-14_1.721.0

- Add `/protect/cash_advance/decision/create` and `/protect/cash_advance/repayment/create` for reporting Cash Advance Index decision and repayment feedback.

### 2020-09-14_1.720.0

- Add `/identity/match/list` to return a paginated history of Link-originated Identity Match attempts with `PASS`, `FAIL`, and `UNKNOWN` outcomes.

### 2020-09-14_1.719.1

- Added `TRANSFER_OUT` to the list of possible Virtual Account transaction types.

### 2020-09-14_1.719.0

- `/item/import` no longer requires `products` or `user_auth.auth_token`. Neither was ever checked for callers who authenticate with `user_auth.user_id`. `user_auth.auth_token` and `options` are now deprecated, and `institution_id` documents when it needs to be sent. Existing integrations that send any of these fields continue to work.

### 2020-09-14_1.718.1

- Add `webull` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Webull integration.

### 2020-09-14_1.718.0

- Add `USER_INCOME_VERIFICATION` and `USER_INCOME_VERIFICATION_RISK_SIGNALS` to `/sandbox/income/fire_webhook` so New User API integrations can trigger test webhooks with a public `user_id`.

### 2020-09-14_1.717.0

- [Breaking for Go] Allow `user_id` in place of `user_token` on `/credit/payroll_income/refresh` and `/credit/employment/get`. Existing integrations can continue to use `user_token`.

### 2020-09-14_1.716.3

- Added `prediction market` as an investment account subtype.

### 2020-09-14_1.716.2

- Document `/user/items/associate` in the public API reference, for associating Items with a `user_id`. Items already associated with a different `user_id` are reassociated with the target User, and a single request can associate up to 100 Items.

### 2020-09-14_1.716.1

- Add `user_id` field to the `/payment_initiation/payment/create`, `/payment_initiation/consent/create` and `/wallet/transaction/execute` endpoints.

### 2020-09-14_1.716.0

- [Breaking] Rename the `/beta/issues/v1/get` impact fields from `affected_new_connection_count` and `affected_existing_connection_count` to `affected_new_item_count` and `affected_existing_item_count`.

### 2020-09-14_1.715.6

- internal changes only

### 2020-09-14_1.715.5

- Add `merchant_category_code` to the Transaction object on `/transactions/get` and `/transactions/sync`. This is the merchant category code reported by the financial institution, normalized to four digits. It is populated only where the institution sends one, typically card purchases.

### 2020-09-14_1.715.4

- Correct Investments sample responses so `cost_basis` represents total acquisition cost and vested assets are associated only with equities.

### 2020-09-14_1.715.3

- Document the `USER_INCOME_VERIFICATION`, `USER_INCOME_VERIFICATION_RISK_SIGNALS`, and `USER_INCOME_VERIFICATION_REFRESH_RECONNECT_NEEDED` webhooks in the public OpenAPI schema for Income integrations using the User API.
- Add `bizcap` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the BizCap integration.

### 2020-09-14_1.715.2

- Remove the obsolete `/protect/event/get` instruction from the `PROTECT_USER_EVENT` webhook description.

### 2020-09-14_1.715.1

- internal changes only

### 2020-09-14_1.715.0

- Add `/sandbox/user/fire_webhook` for firing test webhooks associated with a user rather than an Item. Identify the user with a `user_id` (or a `user_token`, for integrations that predate the [New User APIs](https://plaid.com/docs/api/users/user-apis)) and pass the destination URL as `webhook`. Supported `webhook_code` values are `USER_CHECK_REPORT_READY`, `USER_CHECK_REPORT_FAILED`, `CHECK_REPORT_READY`, and `CHECK_REPORT_FAILED`.

### 2020-09-14_1.714.0

- [Breaking] Allow `user_id` in place of `user_token` on `/credit/sessions/get`, `/credit/bank_income/get`, `/credit/bank_income/pdf/get`, `/credit/bank_statements/uploads/get`, `/credit/payroll_income/get`, `/credit/payroll_income/risk_signals/get`, and `/credit/payroll_income/parsing_config/update`. Existing integrations can continue to use `user_token`.

### 2020-09-14_1.713.2

- Restore the legacy nested `subscores` field on Protect `TrustIndex` and private Cognito responses.
- Add `cybrid` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Cybrid integration.

### 2020-09-14_1.713.1

- Add `airwallex` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Airwallex integration.

### 2020-09-14_1.713.0

- [Breaking] Remove the legacy nested `subscores` field from Protect `TrustIndex` responses. Per-amount-bucket subscores on `/protect/compute` are unchanged.

### 2020-09-14_1.712.0

- [Breaking] Correct Identity Match score objects to be non-null, with nullable inner fields when matching data is unavailable.

### 2020-09-14_1.711.0

- Add the hidden beta `/beta/issues/v1/get` endpoint for retrieving public institution issue details by issue ID.

### 2020-09-14_1.710.0

- internal changes only

### 2020-09-14_1.709.4
- Add `tax_lots` to investment holdings in `/cra/check_report/verification/get` responses, returning per-lot acquisition data when provided by the institution.

### 2020-09-14_1.709.3
- Add `tax_lots` to investment holdings in `/asset_report/get` responses, returning per-lot acquisition data when provided by the institution.

### 2020-09-14_1.709.2

- Expose `/fdx/recipients` and `/fdx/recipient/{recipientId}` in public documentation, and clarify their descriptions and example values. The `x-hidden-from-docs` flag set when these endpoints were added pre-GA is removed; their request/response shapes are unchanged.

### 2020-09-14_1.709.1

- Clarify that `notes` are optional for `OTHER` Protect reports.

### 2020-09-14_1.709.0

- internal changes only

### 2020-09-14_1.708.3
- Add `cra_home_lending` to the `Products` enum.

### 2020-09-14_1.708.2

- internal changes only

### 2020-09-14_1.708.1

- Add `USER_INCOME_VERIFICATION`, `USER_INCOME_VERIFICATION_RISK_SIGNALS`, and `USER_INCOME_VERIFICATION_REFRESH_RECONNECT_NEEDED` webhooks for Income customers integrated with the new User APIs.

# 45.0.0
- Updating to OAS 2020-09-14_1.708.0

## OpenAPI Schema Changes
### 2020-09-14_1.708.0
- [Breaking] Preserve arbitrary JSON value types in `/cra/report/get` product `metadata` and `attributes` maps and scalar values in `/cra/credit_profile/report/get` cash flow and network insight attribute maps generated by client libraries.

### 2020-09-14_1.707.1
- Add `increase` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Increase integration.

### 2020-09-14_1.707.0
- Add hidden `user_id` request fields to `/credit/sessions/get` and `/credit/bank_statements/uploads/get`.

# 44.0.0
- Updating to OAS 2020-09-14_1.706.1

## Breaking changes in this version
- [BREAKING] For `/cra/check_report/create`, replace `CraCheckReportCashflowInsightsGetOptions`, `CraCheckReportIncomeInsightsGetOptions`, `CraCheckReportLendScoreGetOptions`, `CraCheckReportNetworkInsightsGetOptions`, and `CraCheckReportVerificationGetEmploymentRefreshOptions` with the corresponding `CraCheckReportCreate*Options` interfaces. The old interfaces remain available for the deprecated `/get` options, and request JSON is unchanged. (OAS 2020-09-14_1.700.0)
- [BREAKING] Use `ProductsTerminateReasonCode` for both Item and user product termination; `ItemProductsTerminateReasonCode` and `UserProductsTerminateReasonCode` were removed. Accepted wire values are unchanged. (OAS 2020-09-14_1.701.1)
- [BREAKING] Object-literal fixtures for `BankTransferEvent`, `CreditSessionDocumentIncomeResult`, `LinkEventsWebhook`, `PayrollIncomeObject`, or `Security` must now include the required `receiver_details`, `num_i20s_uploaded`, `environment`, `i20s`, or `figi` property, respectively. Ordinary API response consumption is unchanged. (OAS 2020-09-14_1.699.0, 1.699.5, 1.701.0, 1.701.1, and 1.703.0)
- [BREAKING] `FDXInitiatorFiAttribute.value` is now a `string` instead of `FDXPartyType`. This schema is not referenced by an endpoint. (OAS 2020-09-14_1.703.0)
- [BREAKING] `StudentRepaymentPlanType.InterestOnly` now serializes as `"interest only"` instead of `"interest-only"`, matching the value returned by the API. (OAS 2020-09-14_1.699.1)

## OpenAPI Schema Changes
### 2020-09-14_1.706.1
- Make product `metadata` and `attributes` nullable when unavailable in `/cra/report/get` responses.

### 2020-09-14_1.706.0
- Add the `/transfer/return/recover` endpoint, which lets clients report that they have recovered some or all of the loss on a returned guaranteed transfer.
- Add the `guarantee_reimbursed`, `client_return_recovered`, and `plaid_return_recovered` transfer event types, and add a nullable signed `event_amount` field to the transfer event object.

### 2020-09-14_1.705.4
- Mark superseded products, endpoints, and fields as `deprecated`: the Beacon product (`/beacon/*` endpoints and webhooks, plus the `beacon_user_id` field on Identity Verification responses); Bank Transfer (except the `/bank_transfer/event/*` endpoints, still used for Auth micro-deposits); `/employers/search`; the legacy Cash Flow Updates webhooks superseded by `CASH_FLOW_INSIGHTS_UPDATED`; and the `PaymentInitiationConsentScope`, `TransferCreditFundsSource`, and `RiskReason` schemas.
- Quote `type: string` certain enum values (Prism version number strings, Freddie Mac "yes/no" API string responses) that YAML parsers were coercing to numbers or booleans.
- Expose `/cra/report/get` and its request/response schemas in generated client libraries. The endpoint remains hidden from public documentation.

### 2020-09-14_1.705.3
- Document the `ip_address` field on the `/identity_verification/create` `user` object: accepted only here (not via `/link/token/create`) and captured automatically by the Link SDK, for backend-only integrations that need IP-based risk checks.

### 2020-09-14_1.705.2
- Clarified the `/oauth/token` response `token_type` description (it is `Bearer` for OAuth access tokens); dropped the inaccurate "always Bearer" wording.

### 2020-09-14_1.705.1
- internal changes only

### 2020-09-14_1.705.0
- Type the `product` field of the `CraReportUpdatedWebhook` (`CRA_REPORT`/`CRA_REPORT_UPDATED`) `successful_products`/`failed_products` entries against the `Products` enum instead of a free-form string, matching the sibling `/cra/report/get` product schemas.

### 2020-09-14_1.704.2
- internal changes only

### 2020-09-14_1.704.1
- internal changes only

### 2020-09-14_1.704.0
- internal changes only

### 2020-09-14_1.703.0
- Add the `environment` field to the `LinkEventsWebhook` (`LINK`/`EVENTS`) schema, matching actual behavior.
- Change `FDXInitiatorFiAttribute.value` from the `FDXPartyType` enum to a string, matching the sibling `FDXFiAttribute` (this schema is not referenced by any endpoint).
- Fixed a `TransactionsRuleDetails.query` description that referenced a nonexistent `NAME` field (the enum value is `MERCHANT_NAME`), and a `/cra/encompass/get_reports` example whose `report_status` was not a valid value and whose `generated_at` key should be `created_at`.
- Fixed additional example/consistency issues: `/transactions/get` and `/processor/transactions/get` examples now report the correct `total_transactions`; the Identity Verification `Strategy` note references the `watchlist_screening` step; the `US_SDN` watchlist code label is consistent; `SelfieCapture` examples reflect that only one of `image_url`/`video_url` is populated; the `/institutions/get_by_id` example nests `liabilities` correctly; the `/oauth/token` scope description calls `urn:plaid:params:oauth:user-token` a subject token type; and a `/cra/encompass/load/existing` example was corrected to match its schema.

### 2020-09-14_1.702.4
- Add `hide_gse_details` to `/cra/check_report/verification/pdf/get`. When `true`, the GSE identifiers (the Report ID and `gse_reference_id`) are omitted from the returned Home Lending Report PDF. Defaults to `false`. These identifiers are always present in the `/cra/check_report/verification/get` JSON response regardless of this field.

### 2020-09-14_1.702.3
- Add the `error`, `repairable_items`, and `failed_products` fields to the `CHECK_REPORT_FAILED` and `USER_CHECK_REPORT_FAILED` webhooks.

### 2020-09-14_1.702.2
- Add `tax_lots` to the `/investments/holdings/get` sample response, showing both a holding with per-lot detail and a holding with an empty `tax_lots` array.

### 2020-09-14_1.702.1
- Update descriptions for the CRA `/get` endpoints.

### 2020-09-14_1.702.0
- Add `timestamp` to `/protect/compute` responses to indicate when the Trust Index score and fraud attributes were computed.

### 2020-09-14_1.701.4
- Add `ip_address` (optional, nullable) to the `user` object (`IdentityVerificationCreateRequestUser`) on `/identity_verification/create`. Lets backend-only integrations supply the end user's IP address for IP-based risk checks without launching the Link SDK.

### 2020-09-14_1.701.3
- Add `exclusion_code` to the `CraPartnerInsightsUltraFicoScoreResult` object, exposing the FICO exclusion code that explains why an UltraFICO® score could not be computed due to consumer-data conditions (e.g. insufficient account history).

### 2020-09-14_1.701.2
- Add private-visibility `error`, `repairable_items`, and `failed_products` to the `CHECK_REPORT_FAILED` and `USER_CHECK_REPORT_FAILED` webhooks.

### 2020-09-14_1.701.1
- Add the nullable `receiver_details` field to the `BankTransferEvent` schema returned by `/bank_transfer/event/list` and `/bank_transfer/event/sync`, matching what the API already emits. Currently always `null`.
- [Breaking] Change the generated `reason_code` type for `/item/products/terminate` and `/user/products/terminate` from the unusable `ItemProductsTerminateReasonCode` and `UserProductsTerminateReasonCode` wrapper types to `ProductsTerminateReasonCode`. The accepted JSON values are unchanged.
- Make `home_lending_report_options` visible in the docs for `/cra/check_report/create` and `/link/token/create`.

### 2020-09-14_1.701.0
- Add `figi` to the `Security` schema: the 12-character OpenFIGI identifier, which stays stable across most corporate actions (ticker/CUSIP/name changes) and is the preferred identifier for tracking a security across its lifecycle. Null until Plaid has enriched the security with FIGI data.

### 2020-09-14_1.700.1
- Add the `/sandbox/fdx/consent/seed` endpoint for seeding a test FDX consent grant on Sandbox data partner accounts. Takes `customer_id` and `application_id` (and an optional `consent_id`) and returns the seeded `consent_id`.

### 2020-09-14_1.700.0
- [Breaking] Rename the `/cra/check_report/create` request options schemas for `cashflow_insights`, `lend_score`, `network_insights`, `income_insights`, and the Home Lending Report's `employment_refresh_options` to `CraCheckReportCreate*Options`. The JSON request is unchanged.
- Deprecate the request-time generation config on the CRA `/get` endpoints (`options`, `partner_insights`, `employment_refresh_options`); no longer accepted for new clients (created on or after 2026-07-01).

### 2020-09-14_1.699.6
- Add `cash advance`, `late fee`, `membership fee`, `returned item fee` to the `transaction_code` enum.

### 2020-09-14_1.699.5
- Add `num_i20s_uploaded` to the `document_income_results` object in the `/credit/sessions/get` and `/link/token/get` responses

### 2020-09-14_1.699.4
- Add private-visibility scaffolding for the `CRA_REPORT_UPDATED` webhook (`CRA_REPORT` type), fired when a subscribed CRA report is updated; lists the `successful_products` and `failed_products` for the update. Hidden from the public spec/docs until launch (customer-facing entry follows when `x-private-visibility` flips).

### 2020-09-14_1.699.3
- Add `kick` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Kick integration.

### 2020-09-14_1.699.2
- Adds `DOCUMENT_TYPE_US_STUDENT_I20` enum value (Form I-20 student document) for document metadata
- Add `/fdx/consents`, `/fdx/consents/{consentId}`, and `/fdx/consents/{consentId}/revocation` for managing FDX consent grants. These endpoints remain hidden from public documentation.

### 2020-09-14_1.699.1
- Additions and corrections of enum values returned by API but not mentioned in OpenAPI spec. No actual changes to API behavior.
- `PlaidErrorType`: add 13 error types (`ASSETS_ERROR`, `ENRICH_ERROR`, `STATEMENTS_ERROR`, `RECURRING_TRANSACTIONS_ERROR`, `CRA_MONITORING_ERROR`, `CREDIT_PROFILE_REPORT_ERROR`, `ENCOMPASS_ERROR`, `FRAUD_INSIGHTS_ERROR`, `FREDDIE_MAC_ERROR`, `LINK_DELIVERY_ERROR`, `PROFILE_ERROR`, `TRANSFER_RECURRING_ERROR`, `TRANSFER_REFUND_ERROR`
- Asset Report `warning_code`: add the 5 `BANK_INCOME_INSIGHTS_*` codes
- watchlist `source`: add `retro` enum value
- `TransferNetwork`: add `rfp` enum value (request for payment; closed beta, debit-only)
- `StudentRepaymentPlan.type`: `interest-only` → `interest only` (match the emitted value)

### 2020-09-14_1.699.0
- Add support for the Form I-20 US immigration student document on `/credit/payroll_income/get`. This form now returns an `i20` array which extraction data on uploaded I-20 documents.

# 43.0.0
- Updating to OAS 2020-09-14_1.698.7

## Breaking changes in this version
- [BREAKING] Remove `protect_results` from `LinkSessionResults` in `/link/token/get` responses. The API no longer populates this field. (OAS 2020-09-14_1.697.0)
- [BREAKING] `Recaptcha_RequiredError`: change `http_code` from `string` to `integer`. The API already returns an integer; only the spec was wrong. (OAS 2020-09-14_1.695.0)
- [BREAKING] Replace `report_requested` field with `reports_requested` array field in `/cra/check_report/verification/pdf/get`. (OAS 2020-09-14_1.691.0)
- [BREAKING] Remove `/item/handle_fraud_report` endpoint and its `ItemHandleFraudReportRequest` and `ItemHandleFraudReportResponse` schemas. The endpoint was never wired up for any customer. (OAS 2020-09-14_1.688.9)

## OpenAPI Schema Changes
### 2020-09-14_1.698.7
- Add `kanmon` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Kanmon integration.

### 2020-09-14_1.698.6
- Add `natural` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Natural integration.

### 2020-09-14_1.698.5
- Add `pay` to the `processor` enum on `/processor/token/create`, for creating processor tokens for the Pay.com integration.

### 2020-09-14_1.698.4
- Remove the 1024-character `maxLength` constraint from `notes` on `/protect/report/create`.

### 2020-09-14_1.698.3
- Add `FRAUD_TRANSACTION` to the `reason_code` enum (`ProductsTerminateReasonCode`) accepted by `/item/products/terminate` and `/user/products/terminate`, for terminating an Item due to transaction-level fraud (e.g. unauthorized transactions, card testing, chargebacks, ACH returns, or disputes).
- Add `/cra/report/get` endpoint with CRA report schemas (CraReportGetRequest, CraReportGetResponse, CraReportGetReport, CraReportGetResponseProduct, CraReportGetProductAttributes, CraReportGetProductMetadata).

### 2020-09-14_1.698.2
- Correct stylization, acronym expansions, and factual errors in schema descriptions: "Bacs" (was "BACS"), "International Bank Account Number", "Business Identifier Code", "Government-Sponsored Enterprise" (was "Government Sponsored Entity"), "Registered Disability Savings Plan (RDSP)" (was "RSDP"), "FATCA" filing requirement (description only; was "FACTA"), "E.164" phone format (was "E. 164"), and "Social Security". Also clarified that `balances.available` and `balances.current` may both be `null` for limited-purpose checking accounts, and corrected an endpoint reference in a description (`/processor/stripe/bank_account_token/create`), and normalized two endpoint summaries to refer to the product as a singular "Consumer Report", and normalized "realtime" to the hyphenated "real-time" in balance descriptions. No changes to API behavior.

### 2020-09-14_1.698.1
- Clarify that `/protect/report/create` requires either `user_id` or at least one supported `incident_event` identifier, and that contextual fields alone do not satisfy this requirement.

### 2020-09-14_1.698.0
- Add `guarantee_details` (optional) to `Transfer` and `TransferAuthorization` schemas to surface adaptive guarantee settlement information. Introduces `TransferGuaranteeOutcome` enum, `AuthorizationGuaranteeScheduleItem` and `TransferGuaranteeScheduleItem` objects, `AuthorizationGuaranteeDetails` (outcome + schedule), and `TransferGuaranteeDetails` (guaranteed_amount + schedule). The authorization schedule omits `observation_window_expiration_time`, which is only meaningful on a created transfer. `guarantee_details` is `null` when no guarantee was attempted. The existing `guarantee_decision` and `guarantee_decision_rationale` fields are deprecated in favor of `guarantee_details`.
- Add `requested_amount` to the `proposed_transfer` object on the `/transfer/authorization/create` response. Surfaces the amount the client originally requested, which can differ from the proposed `amount` when only a partial amount is offered for an adaptive guarantee.

### 2020-09-14_1.697.5
- Document support for UltraFICO® scores through the CRA Partner Insights product.

### 2020-09-14_1.697.4
- Correct spec to reflect two missing enum values: add missing `in_epic` enum value to `IDNumberType` and add missing `IDEMPOTENCY_ERROR` enum value to `ErrorType` schema. No changes to actual API behavior.

### 2020-09-14_1.697.4
- Update `Holding.tax_lots` description: remove stale "Absent from the response when the tax lots feature is not yet enabled" clause.

### 2020-09-14_1.697.3
- Add `atomicfi` value to the `processor` enum on `/processor/token/create`.

### 2020-09-14_1.697.2
- Add `payment` and `refund` values to the `transaction_code` enum, and update the field description to note that `transaction_code` is now populated for certain US institutions, in addition to European institutions.

### 2020-09-14_1.697.1
- Add `sub_programs` (`array<string>`) to `WatchlistScreeningHit` and `EntityWatchlistScreeningHit`. Surfaces the sub-program designations published by the issuing authority (for example OFAC SDN program codes like `SDGT`, `SDNTK`, `IRAN`, `RUSSIA-EO14024`).

### 2020-09-14_1.697.0
- [Breaking] Remove `protect_results` from `LinkSessionResults` in `/link/token/get` responses. The API no longer populates this field.

### 2020-09-14_1.696.1
- Add `tax_lots` array field to `Holding` and introduce `HoldingTaxLot` schema with 7 fields: `institution_lot_id`, `original_purchase_datetime`, `quantity`, `purchase_price`, `cost_basis`, `current_value`, and `position_type`. Introduce `HoldingTaxLotPositionType` enum (`LONG`, `SHORT`).

### 2020-09-14_1.696.0
- Add `ACCOUNT_FUNDING` and `AUTO_REFUND` values to the `WalletTransaction.type` enum. These transaction types are already returned for virtual-account unexpected-payment handling and were documented but missing from the spec.

### 2020-09-14_1.695.0
- [Breaking] `Recaptcha_RequiredError`: change `http_code` from `string` to `integer`. The API already returns an integer; only the spec was wrong.
- Add `BASE_REPORT_ERROR` to the `error_type` enum (`PlaidErrorType`).
- `IncomeVerificationRiskSignalsStatusWebhook`: fix the `required` list to reference `risk_signals_status` instead of a non-existent `status` field.
- `Recaptcha_RequiredError`: mark `display_message` nullable and remove `link_user_experience`, `common_causes`, and `troubleshooting_steps` from `required`. This schema object is used for documentation only; describing these fields as required is misleading.
- Remove `database_insights_pending` from the `verification_status` description on product-endpoint account schemas — it is only returned in the Link `onSuccess` metadata, not by these endpoints.
- Add `STARTED` and `INTERNAL_ERROR` to the `CreditSessionBankIncomeStatus` enum.
- Add `STARTED` and `INTERNAL_ERROR` to the `CreditSessionBankEmploymentStatus` enum.
- Fix various webhook and error response examples to conform to their schemas.

### 2020-09-14_1.694.0
- Add `custom_attributes` field to `TransferAuthorizationCreateRequest`.

### 2020-09-14_1.693.0
- Add `reason_codes` array to `CraPartnerInsightsBaseFicoScore` and `negative_reason_codes` / `positive_reason_codes` arrays to `CraPartnerInsightsUltraFicoScore`. The corresponding individual `reason_code_1` through `reason_code_4` and `positive_reason_code_1` through `positive_reason_code_4` fields are now deprecated.

### 2020-09-14_1.692.7
- Add `model_version` string field to `PrismInsights` and deprecate the integer `version` field. Required to surface Prism Insights v4.1 and any future non-integeter model versions.

### 2020-09-14_1.692.6
- Add private-visibility scaffolding for `POST /fraud_insights/connection_event/send` (501 stub; customer-facing entry follows when `x-private-visibility` flips).

### 2020-09-14_1.692.5
- Add `interchecks` value to the `processor` enum on `/processor/token/create`.

### 2020-09-14_1.692.4
- Redeclare `name`, `official_name`, `mask`, and `verification_name` on the second `allOf` piece of `InvestmentAccount`, `BusinessAccount`, `AccountIdentity`, and `AccountIdentityMatchScore`. The fields are already declared on `AccountBase`; the redeclaration prevents the `plaid-python` SDK (>= 39.0.0) from routing them through its `additional_properties_type` handler, which upconverts date-shaped string values (e.g. an account literally named `"June - 529"`) into `datetime.date` objects in `to_dict()`. No change to the API response shape.

### 2020-09-14_1.692.3
- Add private-visibility scaffolding for `POST /fraud_insights/connection_risk_score/get` (501 stub; customer-facing entry follows when `x-private-visibility` flips).

### 2020-09-14_1.692.2
- Update `CraUserCheckReportFailedWebhook` (`USER_CHECK_REPORT_FAILED`) description to document that customers can call `/user/items/get` and inspect non-null `error` objects on the associated Items to retrieve error details, matching the existing guidance on `CraCheckReportFailedWebhook` (`CHECK_REPORT_FAILED`).

### 2020-09-14_1.692.1
- Correct the `/statements/download` success response content type from `application/json` to `application/pdf` to match the binary PDF body the endpoint actually returns.

### 2020-09-14_1.692.0
- `/cra/check_report/income_insights/get`: `income_streams` is now marked as required on `CraIncomeInsights` and is always present on the response. When there are no income streams for the report, it is returned as an empty array (`[]`) instead of being omitted.

### 2020-09-14_1.691.2
- Update `/user/products/terminate` description to clarify which subscription bundles are terminated, the billing impact, and the CRA Monitoring carve-out.
- Restore the `/user/items/remove` description paragraph that points users to `/user/products/terminate` for stopping billing and to the Consumer Service Center for user-initiated data deletion.

### 2020-09-14_1.691.1
- Add `frame` value to the `processor` enum on `/processor/token/create`.

### 2020-09-14_1.691.0
- [Breaking] Replace `report_requested` field with `reports_requested` array field in `/cra/check_report/verification/pdf/get`.
- Add `income` value to `CraCheckReportVerificationPdfReportType`.

### 2020-09-14_1.690.1
- Expose `/user/products/terminate` in the public OpenAPI spec (previously hidden from client libraries).

### 2020-09-14_1.690.0
- Add an optional `subscores` object to the `/protect/compute` response and a new `ProtectComputeSubscores` schema. For cash-advance models, exposes per-bucket subscores (`cash_advance_bucket_0_25` through `cash_advance_bucket_400_500`) where each scored bucket is a 0-100 trust index score (higher = lower fraud risk). Both the wrapper `subscores` field and each individual bucket key are omitted from the response when not scored: models that do not produce subscores will not include the `subscores` key in the response at all, and partially-scored responses include only the bucket keys that were scored.

### 2020-09-14_1.689.0
- Add optional `user_id` field to `CraCreditProfileReportGetResponse`.

### 2020-09-14_1.688.10
- Add `reason_code` enum values to `/item/products/terminate` and `/user/products/terminate`

### 2020-09-14_1.688.9
- [Breaking] Remove `/item/handle_fraud_report` endpoint and its `ItemHandleFraudReportRequest` and `ItemHandleFraudReportResponse` schemas. The endpoint was never wired up for any customer.

### 2020-09-14_1.688.8
- Expose the `limited_purpose_types` filter on `LinkTokenCreateDepositoryFilter` and `DepositoryFilter`, and the `LimitedPurposeTypes` and `LimitedPurposeType` schemas, in the public OpenAPI spec (previously hidden from client libraries). Used in conjunction with the `limited purpose checking` depository subtype to restrict which kinds of limited purpose checking accounts may be connected in Link.

### 2020-09-14_1.688.7
- Add income schema types (`CraVerificationIncome*`) to CRA Home Lending Verification Report
- Add `income` field to `CraVerificationReport`
- Add `INCOME` to `CraCheckReportVerificationGetReportType` enum
- Document that `/sandbox/transactions/create` only applies custom transactions to the depository account on `user_transactions_dynamic` Items

# 42.2.0
- Updating to OAS 2020-09-14_1.688.6

## OpenAPI Schema Changes
### 2020-09-14_1.688.6
- Updated `/user_account/session/get` sample response to include `identity_edit_history`

### 2020-09-14_1.688.5
- Expose `/cra/credit_profile/report/get` and its request/response schemas in the public OpenAPI spec (previously hidden from client libraries)
- Mark `/credit/bank_income/refresh` as `deprecated: true`. The backend implementation was removed, and the endpoint returns `Unimplemented` at runtime. To refresh Bank Income data, send the user through Link Update Mode, or migrate to CRA Income Insights and call `/cra/check_report/create`.

### 2020-09-14_1.688.4
- Document that `/transfer/metrics/get` returns static placeholder values in the Sandbox environment

### 2020-09-14_1.688.3
- Mark `/protect/event/send` and `/protect/event/get` as `deprecated: true`

### 2020-09-14_1.688.2
- Hide `/protect/event/send` and `/protect/event/get` endpoints from public API docs

### 2020-09-14_1.688.1
- Add `/sandbox/item/application/seed` endpoint for seeding connected applications on Permissions Manager sandbox items

# 42.1.0
- Updating to OAS 2020-09-14_1.688.0

## OpenAPI Schema Changes
### 2020-09-14_1.688.0
- Add additional fields to CRA Partner Insights UltraFICO response (hidden from docs)

### 2020-09-14_1.687.1
- Add `limited purpose checking` to `DepositoryAccountSubtype`, `DepositoryAccount`, and `AccountSubtype` schemas
- Add `limited_purpose_types` filter field to `DepositoryFilter` and `LinkTokenCreateDepositoryFilter` (hidden from docs)
- Add `LimitedPurposeTypes` and `LimitedPurposeType` schemas (hidden from docs)

### 2020-09-14_1.687.0
- Add new field `disconnect_time` to `PendingDisconnectWebhook`

### 2020-09-14_1.686.4
- Income Insights doc fixes

### 2020-09-14_1.686.3
- Update `/cra/check_report/income_insights/get` sample response to V2 schema

### 2020-09-14_1.686.2
- Unhide Income Insights V2 fields and hide Income Insights v1 fields

### 2020-09-14_1.686.1
- Add `home_lending_report_options` to `CraCheckReportCreateBaseReportOptions` and `LinkTokenCreateRequestCraOptionsBaseReport` for configuring Home Lending Report generation (VOA, Employment Refresh) on base report creation

# 42.0.0
- Updating to OAS 2020-09-14_1.686.0

## Breaking changes in this version
- [BREAKING] Remove deprecated beta `recurrence` field from `Enrichments` schema in `/transactions/enrich` response and remove `Recurrence` and `RecurringFrequency` schema definitions
- [BREAKING] Update `InvestmentsHoldingsGetResponse`, `InvestmentsTransactionsGetResponse`, `InvestmentsAuthGetResponse`, `ProcessorInvestmentsHoldingsGetResponse`, and `ProcessorInvestmentsTransactionsGetResponse` to use `InvestmentAccount` instead of `AccountBase`
- [Breaking] `CraPartnerInsightsPrism` is now nullable. The `prism` field will be omitted from `/cra/check_report/partner_insights/get` responses when Prism Data was not included in the request. Clients that always expect `prism` to be present should update to handle a null or missing value.
- [Breaking] Remove Plaid Check Score references from the API. Plaid Check Score is not in active use by customers and has been deprecated in favor of the Plaid LendScore.

## OpenAPI Schema Changes
### 2020-09-14_1.686.0
- Add Income Insights V2 schemas and fields to client libraries (hidden from docs)
### 2020-09-14_1.685.3
- Add `cfi_code` field to the Investments `Security` schema.

### 2020-09-14_1.685.2
- Add `protect_transactions` to the public `Products` and `UserBasedProducts` enums and expose it in `/link/token/create` product array docs.

### 2020-09-14_1.685.1
- Add Item IDs to FAILED CHECK_REPORT webhooks for closed beta

### 2020-09-14_1.685.0
- [BREAKING] Remove deprecated beta `recurrence` field from `Enrichments` schema in `/transactions/enrich` response and remove `Recurrence` and `RecurringFrequency` schema definitions

### 2020-09-14_1.684.1
- Add missing investment account subtypes to `InvestmentAccountSubtype` and `InvestmentAccountSubtypeStandalone` schemas: `fhsa`, `line of credit`, `roth 403B`, `roth 457b`, `roth pension`, `roth profit sharing plan`, `roth thrift savings plan`, and `thrift savings plan`. Add these subtypes plus `qshr` to the `AccountSubtype` enum.

### 2020-09-14_1.684.0
- Add `InvestmentAccountBalance` and `InvestmentAccount` schemas to expose `margin_loan_amount` on investment endpoints
- [BREAKING] Update `InvestmentsHoldingsGetResponse`, `InvestmentsTransactionsGetResponse`, `InvestmentsAuthGetResponse`, `ProcessorInvestmentsHoldingsGetResponse`, and `ProcessorInvestmentsTransactionsGetResponse` to use `InvestmentAccount` instead of `AccountBase`

### 2020-09-14_1.683.2

### 2020-09-14_1.683.1
- Add version `4.1` to `PrismDetectVersion`, `PrismCashScoreVersion`, `PrismExtendVersion`, and `PrismInsightsVersion` enums for Prism v4.1 support in `/cra/check_report/partner_insights/get`.

### 2020-09-14_1.683.0
- Add OpenAPI spec for `/item/products/terminate` and `/item/handle_fraud_report` endpoints

### 2020-09-14_1.683.0
- Add `user_id` field to `CreditBankIncomeGetRequest`, `CreditBankIncomePDFGetRequest`, `CreditBankIncomeRefreshRequest`, `CreditBankIncomeWebhookUpdateRequest`, `CreditPayrollIncomeParsingConfigUpdateRequest`, `CreditPayrollIncomeRiskSignalsGetRequest`, `CreditPayrollIncomeGetRequest`, `CreditPayrollIncomePrecheckRequest`, and `CreditPayrollIncomeRefreshRequest`.

### 2020-09-14_1.682.12
- Update `with_guarantee` field in `/transfer/authorization/create` with clearer wording

### 2020-09-14_1.682.11
- Update `/user/items/remove` description with clearer wording

### 2020-09-14_1.682.10
- Add `cfi_code` to the Investments `Security` model.

### 2020-09-14_1.682.9
- Make `with_upgraded_user` field in `/user/create` visible in docs

### 2020-09-14_1.682.8
- Remove deprecated `prism_products` field from `CraCheckReportCreatePartnerInsightsOptions`, `CraCheckReportPartnerInsightsGetOptions`, `LinkTokenCreateRequestCraOptionsPartnerInsights`, and `LinkTokenCreateRequestCreditPartnerInsights` schemas. Remove deprecated `PrismProduct` enum. Use `prism_versions` instead.

### 2020-09-14_1.682.7
[Breaking] `CraPartnerInsightsPrism` is now nullable. The `prism` field will be omitted from `/cra/check_report/partner_insights/get` responses when Prism Data was not included in the request. Clients that always expect `prism` to be present should update to handle a null or missing value.

### 2020-09-14_1.682.6

### 2020-09-14_1.682.5
Update copy for Layer email availability

### 2020-09-14_1.682.4
- Add `link_session_id` field to `ProtectUserEventWebhook`
-

### 2020-09-14_1.682.3
[Breaking] Remove Plaid Check Score references from the API. Plaid Check Score is not in active use by customers and has been deprecated in favor of the Plaid LendScore.

# 41.4.0
- Updating to OAS 2020-09-14_1.682.2

## OpenAPI Schema Changes
### 2020-09-14_1.682.2
- Add personal_finance_category to BaseReportTransaction model.

### 2020-09-14_1.682.1
- Update `ProtectComputeResponse`: promote `score` and `model` to top-level fields, rename `fraud_attributes` to `attributes`, and remove `trust_index` and `subscores`
- Mark `ProtectComputeResponse.score` as nullable so it is omitted from the API response when no trust index score is present, preventing clients from seeing a spurious `"score": 0`

### 2020-09-14_1.682.0
- Add `has_null_available_balance` field to `OverrideAccounts` schema. When set to `true`, the Sandbox test account will always return `null` for its available balance. Cannot be set together with `force_available_balance`.

### 2020-09-14_1.681.9
- Add `fico` field to `CraCheckReportPartnerInsightsGetPartnerInsights`, `CraCheckReportCreatePartnerInsightsOptions`, and `LinkTokenCreateRequestCraOptionsPartnerInsights` schemas to support UltraFICO score generation; add new `CraPartnerInsightsFicoInput`, `CraPartnerInsightsUltraFicoScoreRequest`, `CraPartnerInsightsBaseFicoScore`, `CraPartnerInsightsUltraFicoScoreVersion`, `CraPartnerInsightsBureau`, and `CraPartnerInsightsBaseFicoScoreVersion` schemas

### 2020-09-14_1.681.8
- Update `beta/transactions/rules/v1` endpoints to use `client_user_id` instead of `access_token`
- Split `personal_finance_category` into `pfc_primary_category` and `pfc_detailed_category` on rule request/response schemas; add optional `pfc_version` field
- Rename `TransactionsRuleField` enum value `NAME` to `MERCHANT_NAME`
- Add `updated_at` and `client_user_id` to `TransactionsCategoryRule`; replace `item_id` and `personal_finance_category`

### 2020-09-14_1.681.7
- Add `sdk` field to `ProtectModelInputs` on `ProtectComputeRequest`.

### 2020-09-14_1.681.6
- Clarify `/protect/compute` `model` field: version suffix is required and must be `major.minor` format; removed references to versionless model names
- Expand `require_extracted_data` field description to document HTTP 400 / `FAILED_PRECONDITION` behavior when set to `true`
- Add readiness error to `/protect/compute` endpoint description: for link-session models, calling the endpoint before the Link session is complete returns HTTP 400 with `error_type` = `INVALID_REQUEST` and `error_code` = `FAILED_PRECONDITION`

# 41.3.0
- Updating to OAS 2020-09-14_1.681.5

## OpenAPI Schema Changes
### 2020-09-14_1.681.5
- Add `ELIGIBILITY_FOR_GOVT_BENEFITS` permissible purpose to `ConsumerReportPermissiblePurpose` schema

# 41.2.0
- Updating to OAS 2020-09-14_1.681.4

## OpenAPI Schema Changes
### 2020-09-14_1.681.4
- Add `client_user_id` field to `ProtectUserEventWebhook`

### 2020-09-14_1.681.2
- Add `edits_current` field to `UserAccountIdentityEditCounts` schema. This field tracks the number of edits made to a specific identity field during the current session.

### 2020-09-14_1.681.1
- Add `user_id` field to the following webhook schemas: `SyncUpdatesAvailableWebhook`, `ItemPendingExpirationWebhook`, `ItemErrorWebhook`, `ItemLoginRepairedWebhook`, `InvestmentsTransactionsDefaultUpdateWebhook`, `InvestmentsTransactionsHistoricalUpdateWebhook`, `HoldingsDefaultUpdateWebhook`, `LiabilitiesDefaultUpdateWebhook`, `ItemPendingDisconnectWebhook`, `ItemUserPermissionRevokedWebhook`, `NewAccountsAvailableWebhook`, `UserAccountRevokedWebhook`, `LinkSessionFinishedWebhook`

### 2020-09-14_1.681.0
- Add `trust_index_score` field to `risk_check` schema for IDV endpoints.

### 2020-09-14_1.680.9
- Add `payee_verification_status` field to `WalletTransaction` schema. This field indicates the result of payee verification checks for EUR payouts.

# 41.1.0
- Updating to OAS 2020-09-14_1.680.8

## OpenAPI Schema Changes
### 2020-09-14_1.680.8
- Add `cra_plaid_credit_score` value to Products enum. Note that this value is deprecated and is added only to reflect current API behavior, as it is present in the supported products array returned by insititutions endpoints. `cra_plaid_credit_score` should not be used in any requests to `/link/token/create` and is planned to be removed from the API.

### 2020-09-14_1.680.7
- Add `environment` field to `ProtectUserEventWebhook`

### 2020-09-14_1.680.6
- Add 'investment_auth' as an available product in the request to `/partner/customer/create`

### 2020-09-14_1.680.6
- Add `201` response to `/user/create`

### 2020-09-14_1.680.5
- Add `/user/items/remove` endpoint

### 2020-09-14_1.680.4
- (hidden) Add `/user/identity/remove` endpoint to allow customers to explicitly purge identity data

### 2020-09-14_1.680.3
- Mark `is_investments_fallback_item` as an optional rather than required parameter in the response schema for `/processor/investments/holdings/get` endpoint (not yet currently used in Production by any customers), to achieve consistency with `/investments/holdings/get`. 

### 2020-09-14_1.680.2
- Add `/user_account/session/event/send` endpoint for Layer customer event tracking

### 2020-09-14_1.680.1
- Update /verification/pdf/get endpoint request attribute from `report_type` to `report_requested`.

# 41.0.0
- Updating to OAS 2020-09-14_1.680.0
## Breaking changes in this version
- [BREAKING] Make Personal Financial Category version fields enums.
- [Breaking] Remove `/user/items/list` endpoint (not used by or exposed to any customers)

## OpenAPI Schema Changes
### 2020-09-14_1.680.0
- Add Facial Duplicate data to IDV APIs.

### 2020-09-14_1.679.1
- Fix description and summary field for `/user/get`

### 2020-09-14_1.679.0
- Fix invalid OpenAPI syntax in `IdentityVerificationListRequest` schema object
- Extensive documentation changes (including field re-ordering) to support new `user_id` and new user APIs

### 2020-09-14_1.678.3
- [Breaking] Remove `/user/items/list` endpoint (not used by or exposed to any customers)

### 2020-09-14_1.678.2
- Add `required_account_subtypes` and `provided_account_subtypes` to `Error` response object for NO_ACCOUNTS errors (currently only populated when `investments_auth` present in `enabled_products`)

### 2020-09-14_1.678.1
- Internal changes only

### 2020-09-14_1.678.0
- Add `request_guarantee` to `/transfer/authorization/create`
- Mark `with_guarantee` deprecated in `/transfer/authorization/create`

### 2020-09-14_1.677.3
- Add user_id to `/link/token/get` response.
- Remove beta from NewUserID description.

### 2020-09-14_1.677.2
- Add user_id to `/sandbox/public_token/create` request object

### 2020-09-14_1.677.1
- [BREAKING for Go] Add user_id to `/user/items/get` request object and make user_token optional.

### 2020-09-14_1.677.0
- [BREAKING for Go] (beta) Add user_id to `/sandbox/user/reset_login` request object and make user_token optional.

### 2020-09-14_1.676.0
- [BREAKING] Make Personal Financial Category version fields enums.

# 40.0.0
- Updating to OAS 2020-09-14_1.675.0

## Breaking changes in this version
- [Breaking for Go] make user_token not required for `sandbox/cra/cashflow_updates/update`

- [Breaking] make user_token not required for `cra/monitoring_insights/get`, `cra/check_report/create` and `cra/monitoring_insights/subscribe`

## OpenAPI Schema Changes
### 2020-09-14_1.675.0
- [Breaking for Go] make user_token not required for `sandbox/cra/cashflow_updates/update`

### 2020-09-14_1.674.1
- (beta) Add `/user/products/terminate` endpoint

### 2020-09-14_1.674.0
- [Breaking] make user_token not required for `cra/monitoring_insights/get`, `cra/check_report/create` and `cra/monitoring_insights/subscribe`

### 2020-09-14_1.673.4
- (beta) Remove unused IDENTITY_ERROR error type

### 2020-09-14_1.673.3
- Fix validation errors in OpenAPI spec

### 2020-09-14_1.673.2
- Add `network_insights` to `cra_options`

### 2020-09-14_1.673.1
- Add `income_provider` field to `bank_income_sources` objects returned by `/cra/check_report/income_insights/get`

### 2020-09-14_1.673.0
- Add `status` field to `/cra/check_report/income_insights/get`'s `bank_income_source` object

### 2020-09-14_1.672.5
- Add CRA User webhooks

### 2020-09-14_1.672.5
- (beta) Remove references to the `PLAID-NEW-USER-API-ENABLED` header in favor of the `with_upgraded_user` request field

### 2020-09-14_1.672.4
- Make `latest_scored_protect_event` visible on `/identity_verification/get`, `/identity_verification/create` and `/identity_verification/retry` response
- Make `user_id` visible on `/link/token/create` response

### 2020-09-14_1.672.3
- (beta) removed `IdentityCreationResult` from `/user/create` and `/user/update`

### 2020-09-14_1.672.2
- (beta) Add new error type USER_ERROR
- (beta) Add new error type IDENTITY_ERROR

### 2020-09-14_1.672.1
- Make `IncomeProvider` nullable in `/cra/check_report/income_insights/get`

### 2020-09-14_1.672.0
- Add sub-fields to new Account Insights (Europe only) object: `minimum_balance`, `transfers_in`, `total_income`, and `income_excluding_transfers`.
- Fix `category_details` missing a `type` definition (`type: array`) within the `LoanDisbursementsIndicators` object.
- Add document `issue_date` to Identity Verification endpoints

### 2020-09-14_1.671.6
- Add CFU V2 webhook object

### 2020-09-14_1.671.5

### 2020-09-14_1.671.4

### 2020-09-14_1.671.4
- (beta) Rename `require_upgraded_user` boolean field in `/user/create` to `with_upgraded_user`

### 2020-09-14_1.671.3
- Add `IncomeProvider` to `/cra/check_report/income_insights/get`

### 2020-09-14_1.671.2
- (beta) Add `require_upgraded_user` boolean field to the `/user/create` request

### 2020-09-14_1.671.1
- Remove PlaidError schema from irrelevant endpoints

### 2020-09-14_1.671.0
- Add missing PlaidError schema to all endpoints

# 39.1.0
- Updating to OAS 2020-09-14_1.670.0

## OpenAPI Schema Changes
### 2020-09-14_1.670.0
- Add support for investments to `/cra/check_report/verification/get`

### 2020-09-14_1.669.0
- Add `AccountInsights` to `/asset_report/get`

### 2020-09-14_1.668.3
- Update `identity_creation_result` to be `null` for V0 `/user/create` routes

### 2020-09-14_1.668.2
- (beta) use user_id in `/user/third_party_token/create`

### 2020-09-14_1.668.1
- Add `options` for `network_insights` in `link/token/create`, `cra/check_report/create`, and `cra/check_report/network_insights/get`

### 2020-09-14_1.668.0

- Add support for Cashflow Insights and LendScore, including adding `cra_cashflow_insights` and `cra_lend_score` to Products array and creating new `PlaidLendScoreVersion` schema object.
- Documentation-only changes to support a single, shared Signal Rules-based integration path for Balance and Signal Transaction Scores using `/signal/evaluate`.
- Documentation-only changes to support Transfer for Platforms.

### 2020-09-14_1.667.6
- (beta) new `/protect/report/create` endpoint

### 2020-09-14_1.667.5
- Publish `/transfer/platform/originator/create` to docs 
- Publish `/transfer/platform/person/create` to docs
- Publish `/transfer/platform/requirement/submit` to docs

### 2020-09-14_1.667.4
- Fixed a broken documentation link

### 2020-09-14_1.667.3
- Add cra_partner_insights as possible add_ons for `cra/check_report/pdf/get`

### 2020-09-14_1.667.2
- (beta) updated street_1, city, region, and postal_code to no longer be required

### 2020-09-14_1.667.1
- (beta) Allow ClientUserIdentityName to be nullable

# 39.0.0
- Updating to OAS 2020-09-14_1.667.0

## Breaking changes in this version
- (breaking) Remove `cra/check_report/plaid_credit_score/get`
- [BREAKING] Add `item_id` to `/cra/monitoring_insights/subscribe` request

## OpenAPI Schema Changes
### 2020-09-14_1.667.0
- Add `errors` field to `institutions` objects in `/partner/customer/oauth_institutions/get` response

### 2020-09-14_1.666.10
- Add `cra_update_results` field to `results` objects in `/link/token/get` response

### 2020-09-14_1.666.9
- Updated `count` field from `TransferEventSyncRequest` to maximum of 500 and default of 100

### 2020-09-14_1.666.8
- Removed unused `id_numbers` field from `UserCreateRequest` (field was never processed by application logic)
- (beta) updated `ClientUserIdentity.id_numbers` to use `UserIDNumber` from cognito.yml instead of the custom `ClientUserIdentityIdNumber` schema

### 2020-09-14_1.666.7
- (beta) remove `ClientUserIdentityAddressType` from `ClientUserIdentityAddress`

### 2020-09-14_1.666.6
- (beta) added `primary` boolean to `ClientUserIdentityEmail`, `ClientUserIdentityPhoneNumber`, and `ClientUserIdentityAddress`

### 2020-09-14_1.666.5
- (beta) added `SSN` to `ClientUserIdNumberType`

### 2020-09-14_1.666.4
- (beta) updated 'IdentityCreationResultType' enums to be capital
- (beta) update `SSN_LAST_4` to `SSN_LAST_FOUR`

### 2020-09-14_1.666.3
- Updated `/user/get` `client_user_id` field properties to be nullable
- Removed `/user/get` `updated_at` field nullable property

### 2020-09-14_1.666.2
- (beta) Add `cra_lend_score` support to `link/token/create`, `cra/check_report/create`, and `cra/check_report/lend_score/get`
- (breaking) Remove `cra/check_report/plaid_credit_score/get`

### 2020-09-14_1.666.1
- (beta) updated `ErrorType` on `IdentityCreationResult` to be optional

### 2020-09-14_1.666.0
- (beta) Add `/user/get` endpoint to retrieve user identity and information.

### 2020-09-14_1.665.6
- (beta) Add new version of `/user/update`

### 2020-09-14_1.665.5
- Mark `expected_settlement_date` deprecated in `transfer`

### 2020-09-14_1.665.4
- (beta) updated `UserCreateRequest` to include `identity`
- (beta) updated `UserCreateResponse` to include `identity_creation_result`
- (beta) renamed `UserIdentity` to `ClientUserIdentity`

### 2020-09-14_1.665.3
- (beta) created `IdentityCreationResult` shared object

### 2020-09-14_1.665.2
- (beta) created `UserIdentity` shared object

### 2020-09-14_1.665.1
- Hide `cashflow_insights` references

### 2020-09-14_1.665.0
- [BREAKING] Add `item_id` to `/cra/monitoring_insights/subscribe` request

### 2020-09-14_1.664.1
- Deprecate baseline values in `/cra/monitoring_insights/get` response

# 38.1.0
- Updating to OAS 2020-09-14_1.664.0

## OpenAPI Schema Changes
### 2020-09-14_1.664.0
- Add `investments_auth` to enum values for the `additional_consented_products` array in the `/link/token/create` request schema.

### 2020-09-14_1.663.3
- (beta) Add `cra_plaid_credit_score` support to `link/token/create`
- (beta) Add `cra_plaid_credit_score` support to `cra/check_report/create`
- (beta) Add `cra/check_report/plaid_credit_score/get` endpoint

### 2020-09-14_1.663.2
- Add `user_id` to `cra/*` endpoints

### 2020-09-14_1.663.1
- Add `overdraft` account type to the `LoanAccountSubtype` object, where it was erroneously missing 
- Correct missing and incorrect enum values for `ItemConsentedDataScope` object

### 2020-09-14_1.663.0
- (beta) Add `/user/items/associate` endpoint

### 2020-09-14_1.662.1
- Internal changes only

### 2020-09-14_1.662.0
- Add `balance_to_transaction_amount_ratio` to `/signal/evaluate`

### 2020-09-14_1.661.0
- Add `personal_finance_category_version` to `/transactions/get`, `/transactions/sync` and `/transactions/enrich` request options as well as version field in response.

### 2020-09-14_1.660.0
- Add `gse_options` to `base_report` options in `/link/token/create` and `cra/check_report/create`

### 2020-09-14_1.659.0
- Deprecate the `sedol` field in the Investments `Security` object. 
- Deprecate the `sedol` field in the Investments `SecurityOverride` object. 

# 38.0.0
- Updating to OAS 2020-09-14_1.658.0

## Breaking changes in this version

- [BREAKING] To improve consistency and resolve a bug in a third-party client library, changed `MonitoringConsumerReportPermissiblePurpose` schema object title from `ConsumerReportPermissiblePurpose` to `MonitoringConsumerReportPermissiblePurpose`. This may be a breaking change for certain client libraries.

## OpenAPI Schema Changes
### 2020-09-14_1.658.0
- (beta) Add `user_id` field to `/session/token/create` request.
- [BREAKING for Go] (beta) Make `user` object optional in `/session/token/create` if `user_id` is included.

### 2020-09-14_1.657.0
Add Add `subtype` property to the `Security` model.

### 2020-09-14_1.656.1
- Renamed `protect_sdk_session_id` field in the request of `/protect/event/send` to `protect_session_id` for consistency across endpoints.

### 2020-09-14_1.656.0
- Added `aamva_verification` object in the responses of `documentary_verification.documents[].analysis`. This impacts the following endpoints: 
    - `identity_verification/create`
    - `identity_verification/get`
    - `identity_verification/list`
    - `identity_verification/retry`

### 2020-09-14_1.655.0
- Add `max_amount` and `iso_currency_code` to `rfp` in `/transfer/capabilitied/get` response

### 2020-09-14_1.654.0
- [BREAKING] To improve consistency and resolve a bug in a third-party client library, changed `MonitoringConsumerReportPermissiblePurpose` schema object title from `ConsumerReportPermissiblePurpose` to `MonitoringConsumerReportPermissiblePurpose`. This may be a breaking change for certain client libraries.

### 2020-09-14_1.653.0
- (beta) Add optional `user_id` field to `identity_verification/create` and `identity_verification/list` requests. When `user_id` is present during creation and `client_user_id` is not, the `client_user_id` from the associated user will be set on the created identity verification. If `user_id` is present during creation, the `user` object may not also be present. Modifying user data should be done via the `user/update` endpoint.
- [BREAKING for Go] (beta) Make `client_user_id` optional in `identity_verification/list` if `user_id` is included.
- (beta) Add nullable `user_id` to the response of all of the identity verification endpoints:
   - `identity_verification/create`
   - `identity_verification/get`
   - `identity_verification/list`
   - `identity_verification/retry`

### 2020-09-14_1.652.3
- Added support for `cra_monitoring` to `Products` array.

### 2020-09-14_1.652.2
- (beta) Add `/user/items/list` endpoint

### 2020-09-14_1.652.1
- Add `/transfer/ledger/event/list` endpoint

# 37.0.0
- Updating to OAS 2020-09-14_1.652.0

## Breaking changes in this version
- [Breaking] Replacing `voe` references to instead be `employment_refresh` in `/cra/check_report/verification/get` and `/cra/check_report/create`
  - `/cra/check_report/verification/get`'s `reports_requested` options are now `VOA` and `employment_refresh`
  - `voe_options` in the request is now `employment_refresh_options`
  - `/cra/check_report/verification/get`'s response now has `report.employment_refresh` instead of `report.voe`
  - `gse_options.report_type` in `/cra/check_report/create` are now `VOA` and `employment_refresh` 


## OpenAPI Schema Changes
### 2020-09-14_1.652.0
- Add optional `cursor` and `count` fields to the `/payment_initiation/recipient/list` request and `next_cursor` to its response

### 2020-09-14_1.651.2
- (beta) Add `user_id` field to `link/token/create` request
- [BREAKING for Go] (beta) Make `user` object optional in `link/token/create` if `user_id` is included

### 2020-09-14_1.651.1
- Add `error` field to `WALLET_TRANSACTION_STATUS_UPDATE` webhook and to responses of `/wallet/transaction/get` and `/wallet/transaction/list`, containing error details for failed transactions.

### 2020-09-14_1.651.0
- Rename all `/verify/client/*` routes to `/protect/client/*` and update request/response body and field names accordingly.

### 2020-09-14_1.650.1
- Update description for `days_required`

### 2020-09-14_1.650.0
- Add `account_numbers` to `Counterparty` in `/transaction/get` and `/transaction/sync`

### 2020-09-14_1.649.2
- Add `InsitutionID` and `InstitutionName` to `/cra/monitoring_insights/get` response

### 2020-09-14_1.649.1
- Update max value for `cra_options.days_requested` in `link/token/create` to 731 (2 years + 1 days for leap year)
- Reduce max value for `cra_options.days_required` in `link/token/create` to 184 (most number of days in a 6 month period) from 730
- Set max value for `days_required` in `cra/check_report/create` to 184 (most number of days in a 6 month period)

### 2020-09-14_1.649.0
- Add wire_return_fee to Transfer and Transfer Event objects

### 2020-09-14_1.648.2
- Docs-only change to add additional subtypes to the accounts schema

### 2020-09-14_1.648.1
- Add `last_successful_update_time` to `/cashflow_report/get`

### 2020-09-14_1.648.0
- Add `require_identity` to `cra_options.base_report` in `link/token/create` and `/cra/check_report/create` requests 

### 2020-09-14_1.647.1
- Update `/transfer/ledger/distribute` summary

### 2020-09-14_1.647.0
- Add `webhook_codes` field to `/sandbox/cashflow_updates/update` request

### 2020-09-14_1.646.0
- [Breaking] Replacing `voe` references to instead be `employment_refresh` in `/cra/check_report/verification/get` and `/cra/check_report/create`
  - `/cra/check_report/verification/get`'s `reports_requested` options are now `VOA` and `employment_refresh`
  - `voe_options` in the request is now `employment_refresh_options`
  - `/cra/check_report/verification/get`'s response now has `report.employment_refresh` instead of `report.voe`
  - `gse_options.report_type` in `/cra/check_report/create` are now `VOA` and `employment_refresh` 

### 2020-09-14_1.645.1
- Update description of `/transfer/ledger/distribute`

# 36.0.0
- Updating to OAS 2020-09-14_1.645.0

## OpenAPI Schema Changes
### 2020-09-14_1.645.0
- Removes the `payment_details` field from `/accounts/balance/get` request
- Removes the `payment_risk_assessment` from `/accounts/balance/get` response

### 2020-09-14_1.644.1
- Fixed incorrect event type in example for `ProtectUserEventWebhook`.

### 2020-09-14_1.644.0
- [Breaking] For Signal, remove enum values `REAL_TIME_PAYMENTS` and `DEBIT_CARD` as these payment methods are not supported by the Signal product.
- [Breaking] Rename client library `/cra/check_report/create`'s `partner_insights` object to type `CraCheckReportCreatePartnerInsightsOptions` instead of `CraCheckReportPartnerInsightsGetOptions`. All the object fields are identical.
- [Breaking] Rename client library `/cra/check_report/partner_insights/get`'s `option.prism_versions` object to type `PrismVersionsDeprecated` instead of `PrismVersions`. All the object fields' are identical.

### 2020-09-14_1.642.2
- Added `ProtectUserEventWebhook`.

### 2020-09-14_1.642.1
- Deprecated `/link/token/create`'s `base_report`. Revert erroneous deprecation of `cra_options.base_report`.

### 2020-09-14_1.642.0
- Add `error` field to responses of `/payment_initiation/payment/get` and `/payment_initiation/consent/payment/execute` containing error details when the payment fails.

# 35.0.0
- Updating to OAS 2020-09-14_1.641.1

## Breaking changes in this version
- [Breaking] Add /cashflow_report/transactions/get route, identital to /cashflow_report/get minus days_requested request parameter

## OpenAPI Schema Changes
### 2020-09-14_1.641.1
- Fix descriptions for BaseReportAccountMetadata

### 2020-09-14_1.641.0
- Deprecated `/link/token/create`'s `cra_options.base_report` object in favor of `cra_options.client_report_id`

### 2020-09-14_1.640.0
- [Breaking] Add /cashflow_report/transactions/get route, identital to /cashflow_report/get minus days_requested request parameter
- Remove historical_balances from BusinessAccounts object

### 2020-09-14_1.639.0
- Add `webhook` field to `/session/token/create` request

### 2020-09-14_1.638.6
- Deprecate Prism Products field from Partner Insights generation and retrieval

### 2020-09-14_1.638.5
- Add client report id to partner insights

### 2020-09-14_1.638.4
- Remove unused enums for MonitoringInsightsStatus and MonitoringItemStatusCode

### 2020-09-14_1.638.3
- Add Prism Detect and Extend cashscores to CRA Partner Insights 

### 2020-09-14_1.638.2
- (beta) expect a boolean instead of a string in generated client interfaces for PLAID-NEW-USER-API-ENABLED

### 2020-09-14_1.638.1
- Support for upcoming results in `link/token/get`.

### 2020-09-14_1.638.0
-  (pre-release) Preparation for upcoming products.

### 2020-09-14_1.637.6
- Deprecate `report.items.accounts.account_insights` for `/cra/check_report/base_report/get`

# 34.0.0
- Updating to OAS 2020-09-14_1.637.5

## Breaking changes in this version
- [BREAKING] (beta) Updated `user_token` field in `UserCreateResponse` to be optional.

## OpenAPI Schema Changes
### 2020-09-14_1.637.5
- Fix incorrect placement of `nullable: true` on `AccountBaseNullable` object, making the object actually `nullable`.

### 2020-09-14_1.637.4
- Add missing `unsent` value as a possible `verification_status` to reflect actual API behavior.

### 2020-09-14_1.637.3
- (beta) Add `PLAID-NEW-USER-API-ENABLED` as a header parameter to `/user/create`. This header is only for the use of customers in the new user API beta; customers should *not* use this parameter unless they have been advised to do so by Plaid. 
- (beta) Add `PLAID-NEW-USER-API-ENABLED` as a header parameter to `/user/remove`. This header is only for the use of customers in the new user API beta; customers should *not* use this parameter unless they have been advised to do so by Plaid. 

### 2020-09-14_1.637.2
- (beta) Add `user_id` to `/session/token/create` response

### 2020-09-14_1.637.1
- Add optional `institution_id` to `/item/import`

### 2020-09-14_1.637.0
- Add `android_package_name` to `/session/token/create`

### 2020-09-14_1.636.0
- Update `average_inflow_amount` to be positive.

### 2020-09-14_1.635.4
- [BREAKING] (beta) Updated `user_token` field in `UserCreateResponse` to be optional.
- [BREAKING for Go] (beta) Updated `user_token` field in `UserRemoveRequest` to be optional.
- Other hidden changes.

### 2020-09-14_1.635.3
- (beta) Add `user_id` to `/link/token/create` response

# 33.0.0
- Updating to OAS 2020-09-14_1.635.2

## Breaking changes in this version
- [BREAKING] Move `result` from `triggered_rule_details` to `ruleset` in response of `/signal/evaluate`
- [BREAKING] `client_user_id` is now required for `/session/token/create`

## OpenAPI Schema Changes
### 2020-09-14_1.635.2
- Update description of `ruleset.outcome` in `/signal/evaluate` response

### 2020-09-14_1.635.1
- Fix description undeprecating `report.items.accounts.attributes` after it was mistakenly deprecated for `/cra/check_report/base_report/get`

### 2020-09-14_1.635.0
- Add `expected_funds_available_date` to `transfer` and `sweep` objects in responses for `/transfer/create`, `/transfer/get`, `/transfer/list`, `/transfer/sweep/get`, `/transfer/sweep/list`

### 2020-09-14_1.634.3
- Undeprecated `report.items.accounts.attributes` after it was mistakenly deprecated for `/cra/check_report/base_report/get`

### 2020-09-14_1.634.2
- Removed `deposit_switch` from the `products` field in the `/link/token/create` request

### 2020-09-14_1.634.1
- [BREAKING] Move `result` from `triggered_rule_details` to `ruleset` in response of `/signal/evaluate`

### 2020-09-14_1.634.0
- [BREAKING] `client_user_id` is now required for `/session/token/create`

# 32.0.0
- Updating to OAS 2020-09-14_1.633.1

## Breaking changes in this version
- [BREAKING] Update `account` object to nullable in `/processor/transactions/sync` response
- [BREAKING] Update `webhook` field in `IssuesSubscribeRequest` to be required
- [BREAKING] Correct the schema object returned by `AssetReport` `investments` field -- it is now correctly represented as an `AssetReportInvestments` object, not an `AssetReportInvestmentsTransaction` object, to accurately reflect the API behavior.
- [BREAKING] Date of birth is now required within consumer report user identity for `user/create` and `user/update`
- [BREAKING] Update `posted_date` field on `/statements/list` response to be nullable
- [BREAKING] Updated the `investments` schema returned by `/asset_report/get` (`AssetReportInvestments`) to accurately reflect the actual API behavior, including renaming the schema object
- [BREAKING] Changed `score` in `PlaidCheckScore` from a float to an integer

## OpenAPI Schema Changes
### 2020-09-14_1.633.1
- [BREAKING] Update `account` object to nullable in `/processor/transactions/sync` response

### 2020-09-14_1.633.0
- Move `user_id` field of `/session/token/create` request to be within `user`

### 2020-09-14_1.632.6
- Update descriptions for `CashFlowUpdatesLowBalanceWebhook` and `CashFlowUpdatesLargeDepositWebhook`

### 2020-09-14_1.632.5
- Add new `CashFlowUpdatesInsightsWebhook` for Cash Flow Updates

### 2020-09-14_1.632.4
- Add `triggered_rule_details` to `/signal/evaluate` response

### 2020-09-14_1.632.3
- [BREAKING] Update `webhook` field in `IssuesSubscribeRequest` to be required

### 2020-09-14_1.632.2
- Update the `warnings` field in `/cra/check_report/verification/get` response to be required

### 2020-09-14_1.632.1
- Add `AT` and `FI` to the list of available countries

### 2020-09-14_1.632.0
- Add `user_id` field to `/session/token/create` request

### 2020-09-14_1.631.0
- [BREAKING] Correct the schema object returned by `AssetReport` `investments` field -- it is now correctly represented as an `AssetReportInvestments` object, not an `AssetReportInvestmentsTransaction` object, to accurately reflect the API behavior.

### 2020-09-14_1.630.0
- Add optional `income_categories` param to `/cra/monitoring_insights/subscribe` request

### 2020-09-14_1.629.0
- [Breaking] Date of birth is now required within consumer report user identity for `user/create` and `user/update`

### 2020-09-14_1.628.4
- Renamed CRA Cash Flow Updates webhook types

### 2020-09-14_1.628.3
- Adde `warnings` to responses for `cra/check_report/income_insights/get`, `cra/check_report/network_insights/get`, `cra/check_report/cashflow_insights/get`, and `cra/check_report/partner_insights/get`

### 2020-09-14_1.628.2
- Update description for the `options.add_ons` field in `asset_reports/create`

### 2020-09-14_1.628.1
- Add `client_report_id` field to `cra/check_report/create` request and deprecate `base_report.client_report_id` field in `cra/check_report/create`.
- Add `client_report_id` field to `LinkTokenCreateRequestCraOptions` field
- Deprecate `client_report_id` field in `LinkTokenCreateRequestBaseReport`
- Add `client_report_id` field to `CraIncomeInsights`

### 2020-09-14_1.628.0
- Add `redirect_uri` field to `/session/token/create` request

### 2020-09-14_1.627.1
- Update description of `transfer_id` field on `TransferEvent` schema to be empty string for Plaid Ledger Sweep events

### 2020-09-14_1.627.0
- [BREAKING] Update `posted_date` field on `/statements/list` response to be nullable

### 2020-09-14_1.626.0
- Add reason_code field to /transfer/cancel request

### 2020-09-14_1.625.2
- Add `USER_PERMISSION_REVOKED` and `USER_ACCOUNT_REVOKED` webhook codes to `WebhookCodeEnum` in `SandboxItemFireWebhookRequest` to reflect actual API behavior.

### 2020-09-14_1.625.1
- Add new `verification_name` field to `Account`

### 2020-09-14_1.625.0
- Add new `posted_date` field to `/statements/list` response

### 2020-09-14_1.624.0
- (pre-release) Add `human_review` object to the `analysis`  object within each `documentary_verification.documents` object. This change affects the response of all of the identity verification endpoints:
   - `identity_verification/create`
   - `identity_verification/get`
   - `identity_verification/list`
   - `identity_verification/retry`

### 2020-09-14_1.623.0

### 2020-09-14_1.622.0
- [BREAKING] Updated the `investments` schema returned by `/asset_report/get` (`AssetReportInvestments`) to accurately reflect the actual API behavior, including renaming the schema object
- Updated the Auth descriptions to reflect the fact that the preferred method to enable database and micro-deposit-based Auth verification flows is now the Dashboard, and that Database Insights has been deprecated and replaced by the similar product Database Auth.

### 2020-09-14_1.621.0
- [BREAKING] Changed `score` in `PlaidCheckScore` from a float to an integer

# 31.1.0
- Updating to OAS 2020-09-14_1.620.0

## OpenAPI Schema Changes
### 2020-09-14_1.620.0
- Add `intent_id` field to `/transfer/event/sync` response

### 2020-09-14_1.619.1
- Add new `cashflow_updates` webhook triggers
- Remove `reason` field from `MonitoringInsightsWebhook`

### 2020-09-14_1.619.0
- Add `/session/token/create` endpoint

### 2020-09-14_1.618.2
- Add `beacon_user_id` to `/beacon/report_syndication/get` and `/beacon/report_syndication/list` response

### 2020-09-14_1.618.1
- `/cashflow_report/get` endpoint is added. This includes defining the `CashflowReportGetRequest` and `CashflowReportGetResponse` fields. Adding `access_token` as required field in `CashflowReportRefreshRequest`. 

### 2020-09-14_1.618.0
- Add `attributes` object to `BaseReport` definition.

### 2020-09-14_1.617.6
- `/cashflow_report/refresh` endpoint is added. This includes defining the `CashflowReportRefreshRequest` and `CashflowReportRefreshResponse` fields. 

### 2020-09-14_1.617.5
- `submitted_at` is added as an optional field to `/signal/decision/report`.

### 2020-09-14_1.617.4
- `persistentId` and `isTokenizedAccountNumber` fields now only populated for select institutions in sandbox related to TAN-based institutions (ins_13, ins_56) or the default testing OAuth institution (ins_127287)

### 2020-09-14_1.617.3
- Modified how contribution transactions are summed up in `account_details_401k.contribution_details` object in `/investments/auth/get` endpoint.

### 2020-09-14_1.617.2
- Updated PrismCashScore and PrismFirstDetect to allow Score in /cra/check_report/partner_insights/get to be nullable

# 31.0.0
- Updating to OAS 2020-09-14_1.617.1

## Breaking changes in this version
- [Breaking] Removed the deprecated longest_gap_between_transactions, average_inflow_amount, and average_outflow_amount fields from the BaseReportAccountInsights object in the /cra/check_report/base_report/get response.

## OpenAPI Schema Changes
### 2020-09-14_1.617.1
- For Plaid Check: `date_of_birth` is now required within the `consumer_report_user_identity` object when creating or updating a user token.

### 2020-09-14_1.617.0
- [Breaking] Removed the deprecated longest_gap_between_transactions, average_inflow_amount, and average_outflow_amount fields from the BaseReportAccountInsights object in the /cra/check_report/base_report/get response.

### 2020-09-14_1.616.0
- Add `originating_fund_source` to `/wallet/transaction/execute` endpoint.

### 2020-09-14_1.615.0
- Add `account_details_401k` objects to `/investments/auth/get` endpoint.

### 2020-09-14_1.614.1
- Update `owners` field description for empty case

### 2020-09-14_1.614.0
- Add model for the new `retirement_401k` numbers object to the `InvestmentsAuthGetNumbers` schema.

### 2020-09-14_1.613.0
- Add `POST /signal/schedule` endpoint

### 2025-01-27_1.611.0
- Add `end_to_end_id` to `/payment_initiation/payment/get`

### 2020-09-14_1.611.0
- Add RfP to /transfer/capabilities/get

### 2020-09-14_1.610.2
- Update `cashflow_updates` docs to reflect proper cadence

# 30.1.0
- Updating to OAS 2020-09-14_1.610.1
- Updated minimum Axios version to 1.7.4.

## OpenAPI Schema Changes
### 2020-09-14_1.610.1
- Add `funds_available` sweep status and event type

### 2020-09-14_1.610.0
- Add `PaymentInitiationConsentStatusUpdateWebhook` definition.

### 2020-09-14_1.609.0
- Remove `/profile/get` and `/link/profile/eligibility/check` endpoints

### 2020-09-14_1.608.0
- Remove erroneous UserToken object from LinkTokenGetMetadataResponse, as the specification was incorrect and the object was never returned as part of the response.

### 2020-09-14_1.607.0
- Add failure_code and description fields to `/transfer/sweep/get` and `transfer/sweep/list` endpoints. Deprecated `ach_return_code` field of the TransferFailure and TransferRefundFailure objects.

### 2020-09-14_1.606.1
- Updated description to `funding_account_id` field of `transfer/ledger/deposit` and `transfer/ledger/withdraw`

### 2020-09-14_1.606.0
- Add `sandbox/payment/simulate` endpoint to enable testing of payment status transitions.

### 2020-09-14_1.605.0
- Add `nsf_overdraft_transactions_count_30d/60d/90d` fields to `attributes` field of `cra/check_report/base_report/get`

### 2020-09-14_1.604.1
- Add `account_id` to `/transactions/sync` request `options` object.

### 2020-09-14_1.603.2
- Fix incorrect `USER_ACCOUNT_REVOKED` schema and example

### 2020-09-14_1.603.1
- Internal changes only

### 2020-09-14_1.603.0
- (pre-release) Add `fraud_analysis_details` and `image_quality_details` objects to the `analysis`  object within each `documentary_verification.documents` object. These changes affect the response of all of the identity verification endpoints:
   - `identity_verification/create`
   - `identity_verification/get`
   - `identity_verification/list`
   - `identity_verification/retry`

### 2020-09-14_1.602.1
- Documentation-only change to `/cra/monitoring_insights/subscribe` for cadence

### 2020-09-14_1.602.0
- Added `payer_details` field to `payment_initiation/consent/get` response

### 2020-09-14_1.601.2
- Documentation-only change to Investments `Security` object for new Fixed Income fields and sandbox availability

### 2020-09-14_1.601.1
- Update descriptions for `/network/status/get` request fields

### 2020-09-14_1.601.0
- Clean up legacy `/cra/base_report/*` endpoints from libraries in favor of `/cra/check_report/*`
endpoints.

### 2020-09-14_1.600.2
- Update descriptions for `/network/status/get` request and response fields
- Add `nullable: true` to mortgage `account_number` field in the `MortgageLiability` schema to reflect actual behavior.
- Add `transactions_refresh` to `Products` array to reflect actual behavior; this field is not accepted as input to `/link/token/create` but can be part of supported products array in the `Institution` object.

### 2020-09-14_1.600.1
- `depository`+`cash management` Accounts are now eligible for Auth data for certain institutions

### 2020-09-14_1.600.0
- Added `is_tokenized_account_number` to the `numbers.ach` object

### 2020-09-14_1.599.0
- Added `auth_method` field to `Item` object

### 2020-09-14_1.598.0
- Add `user_insights_id` to `/cra/monitoring_insights/get` response
-
### 2020-09-14_1.597.0
- (beta) Add /network/status/get endpoint

### 2020-09-14_1.596.0
- Unhide `/sandbox/cra/cashflow_updates/update`

### 2020-09-14_1.595.0
- Add `ruleset_key` to `/transfer/authorization/create` request

### 2020-09-14_1.594.0
- Deprecated `consumer_dispute_id` field on consumer dispute object

### 2020-09-14_1.593.0
- Add `fixed_income` object (which contains the `yield_rate`, `maturity_date`, `issue_date`, and `face_value` fields) to the Security object (Investments)

### 2020-09-14_1.592.1

### 2020-09-14_1.592.0
- Add `/sandbox/cra/cashflow_updates/update` endpoint

### 2020-09-14_1.591.1
- Hide `TransferMigratedFundingAccountIDRequest` from docs

### 2020-09-14_1.591.0
- (pre-release) Add overall `risk_level`, and in some cases `factors` to each type of `risk_check` object. Also add `first_party_synthentic_fraud` and `third_party_synthentic_fraud` objects to`risk_check.identity_abuse_signals.synthetic_identity`. These changes affect the response of all of the identity verification endpoints:
   - `identity_verification/create`
   - `identity_verification/get`
   - `identity_verification/list`
   - `identity_verification/retry`

### 2020-09-14_1.590.0
- Add `webhook` field to `TransferPlatformOriginatorCreateRequest`

### 2020-09-14_1.589.0
- Add `PLATFORM_ONBOARDING_UPDATE` webhook for transfer

### 2020-09-14_1.588.0
- Add `/processor/investments/transactions/get` endpoint

### 2020-09-14_1.587.1
- Add `institution_name` field in the `Item` object

### 2020-09-14_1.587.0
- Add `/processor/investments/holdings/get` endpoint

# 30.0.0
- Updating to OAS 2020-09-14_1.586.4

## Breaking changes in this version
- [Breaking] Changed the type returned by `/item/get` from `Item` to `ItemWithConsentFields`.
- [Breaking] Changed `ConsentEventCode` enum values. Replaced `PLAID_END_USER_PRIVACY_POLICY` with `USER_AGREEMENT`
- [Breaking] Created `ItemWithConsentFields`, a new object definition that extends the `Item` object to include 1033-related consent fields.
- [Breaking] Removed the 1033-related consent fields from the `Item` object, ensuring that these fields now only appear in the `ItemWithConsentFields` object within the `/item/get` response.

## OpenAPI Schema Changes
### 2020-09-14_1.586.4
- Update `cause` and make it nullable

### 2020-09-14_1.586.3
- Update `email` description in `/user_account/session/get` response

### 2020-09-14_1.586.2
- Update `event_type` description of `/sandbox/transfer/simulate`. Added `funds_available` to status list

### 2020-09-14_1.586.1
- [Breaking] Changed `ConsentEventCode` enum values. Replaced `PLAID_END_USER_PRIVACY_POLICY` with `USER_AGREEMENT`

### 2020-09-14_1.586.0
- Add `webhook` field to requests for `/sandbox/transfer/simulate`, `/sandbox/transfer/refund/simulate`, `/sandbox/transfer/ledger/simulate_available` and `/sandbox/transfer/sweep/simulate`.

### 2020-09-14_1.585.5
- Correct a typo in /link/token/create description

### 2020-09-14_1.585.4
- Updated transition date to move away from deprecated fields in CRA Base Report API

### 2020-09-14_1.585.3
- Fixed erroneous missing `last_statement_balance` field in `StudentLoan` object -- field was returned in API but not in specification.

### 2020-09-14_1.585.2
- Remove minimum length for `end_customer` in `user/create`

### 2020-09-14_1.585.1
- Deprecate `options` in `payment_initiation/consent/create`

### 2020-09-14_1.585.0
- [Breaking] Created `ItemWithConsentFields`, a new object definition that extends the `Item` object to include 1033-related consent fields.
- [Breaking] Removed the 1033-related consent fields from the `Item` object, ensuring that these fields now only appear in the `ItemWithConsentFields` object within the `/item/get` response.

### 2020-09-14_1.584.1
- Deprecated `version` in `cra/check_report/partner_insights/get` in favor of `model_version`

### 2020-09-14_1.584.0
- Made total inflow/outflow amount fields in the `cra/check_report/base_report/get` response nullable

### 2020-09-14_1.583.1
- Updated `description` field in `payment_configuration` object in `/link/token/create` to be optional

### 2020-09-14_1.583.0
- Added total inflow/outflow amount fields to `attributes` object in the `cra/check_report/base_report/get` response

### 2020-09-14_1.582.0
- Added a new field in `/link/token/create`

### 2020-09-14_1.581.0
-  Update `verify_sms` object in the response of all of the identity verification endpoints to add `redacted_at` timestamp:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.580.4
- Fixed an incorrect example response in `/user_account/session/get`

### 2020-09-14_1.580.3
- Fix wrong nullable annotation in `/signal/evaluate` response

### 2020-09-14_1.580.2
- Make `scores` nullable in `/signal/evaluate` and `/processor/signal/evaluate` response

### 2020-09-14_1.580.1
 - Add new `payer_details` field to `payment_initiation/consent/create` in preparation to new account restrictions

### 2020-09-14_1.579.1
 - Add new `type` field to `payment_initiation/consent/create` and deprecate the `scopes` field

### 2020-09-14_1.578.1
-  Update `verify_sms` object in the response of all of the identity verification endpoints to support nullable `verification.phone_number` and expand allowed statuses for `verification.status`:
   - `identity_verification/create`
   - `identity_verification/get`
   - `identity_verification/list`
   - `identity_verification/retry`

### 2020-09-14_1.578.0
-  Add `verify_sms` object in the response of all of the identity verification endpoints:
   - `identity_verification/create`
   - `identity_verification/get`
   - `identity_verification/list`
   - `identity_verification/retry`

### 2020-09-14_1.577.1
- Added support for `signal` to `required_if_supported_products`.
- Added support for `cra_network_insights` to `Products` array.
- Define `MonitoringInsightsWebhook`
- Fix definition for JWTHeader object

### 2020-09-14_1.577.0
- Updated description for the `is_primary_account` field of base reports

### 2020-09-14_1.576.0
- Expose beacon_user_id in `/identity_verification/*` endpoints
- Added new optional parameter `days_required` to `cra_options` in `/link/token/create` and to `/cra/check_report/create`
- Added new metadata object with `start_date` and `end_date` in the responses for:
    - `/cra/check_report/base_report/get`
    - `/cra/check_report/income_insights/get`
    - `/cra/check_report/partner_insights/get`

### 2020-09-14_1.575.1
- Update `date_of_birth` field description in `user/create`

# 29.0.0
- Updating to OAS 2020-09-14_1.575.0

## Breaking changes in this version
- [BREAKING] removed `products` field from `cra/check_report/create` request

## OpenAPI Schema Changes
### 2020-09-14_1.575.0
- Add `primary_account_score` and `is_primary_account` fields to the `cra/check_report/base_report/get` response

### 2020-09-14_1.574.1
- Add `FAILED` enum for Monitoring

### 2020-09-14_1.574.0
- Make `MonitoringInsights` nullable

### 2020-09-14_1.573.2
- Update session results array fields in `/link/token/get` response to be required

### 2020-09-14_1.573.1
- mark `category_id` in BaseReport transaction as nullable
- Update `date_of_birth` description in `user/create`

### 2020-09-14_1.573.0
- Removed `is_missing_income` from `/cra/monitoring_insights/get`

### 2020-09-14_1.572.0
- Add `uuid` validation for `subscription_id` in `/cra/monitoring_insights/get`
- Add `ConsumerReportPermissiblePurpose` to `CraMonitoringInsightsGetRequest`
- Add `HistoricalAnnualIncome` insight

### 2020-09-14_1.571.0
- Add `attributes` and `nsf_overdraft_transactions_count` to `cra/check_report/base_report/get`

### 2020-09-14_1.570.3
- Update product list for `/partner/customer/create`

### 2020-09-14_1.570.2
- Add `predicted_next_date` field to `/transactions/recurring/get`

### 2020-09-14_1.570.1
- Add `end_customer` hidden field to `user/create` for client RealPage

### 2020-09-14_1.569.5
- Show `date_of_birth` on the open API doc

### 2020-09-14_1.569.4
- Add `ssn_last_4` to ConsumerReportUserIdentity

### 2020-09-14_1.569.3
- Add `USER_FRAUD_ALERT` to BaseReportWarningCode

### 2020-09-14_1.569.2
- Removed erroneous `required` attribute from `request_id` field in LinkMetadataEvent object.

### 2020-09-14_1.569.1
-  Add `processing_mode` field to the `PaymentInitiationConsentPaymentExecuteRequest` object for the `/payment_initiation/consent/payment/execute` endpoint

### 2020-09-14_1.568.1
- Updated description of CRA Base Report API fields with new deprecation date

### 2020-09-14_1.568.0
  -  Add `name` object to the `extracted_data` within each `documentary_verification.documents` object in the response of all of the identity verification endpoints:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.567.5
- Add `error_reason` to `/cra/check_report/partner_insights/get`

### 2020-09-14_1.567.4
- [internal only] Hiding plaid_check_score_version from docs

### 2020-09-14_1.567.3
- Update description for `email` field in `/identity_verification/create` and `/identity_verification/retry` to include link to RFC specification on email format

### 2020-09-14_1.567.2
- Publish processor Paynote

### 2020-09-14_1.567.1
- Update description for `add_ons` field in `/asset_report/create`

### 2020-09-14_1.567.0
- [BREAKING] removed `products` field from `cra/check_report/create` request

### 2020-09-14_1.566.0
- Added `status` to the `MonitoringInsightsWebhook` object
- Changed `webhook_code` to be deterministic

### 2020-09-14_1.565.1
- Update `days_available` field description for Asset Reports and CRA Base Reports.

# 28.0.0
- Updating to OAS 2020-09-14_1.565.0

## Breaking changes in this version
### 2020-09-14_1.156.2
- [BREAKING] Remove `from_client_id` and `to_client_id` from `/transfer/ledger/distribute` request
- Add `from_ledger_id` and `to_ledger_id` to `/transfer/ledger/distribute` request
- Add `ledger_id` in transfer routes response examples

### 2020-09-14_1.561.0
- [BREAKING] Add `authorization_id` to /transfer/get request and make `transfer_id` optional.

### 2020-09-14_1.559.0
- Add `name`, `is_default` to /transfer/ledger/get response
- [BREAKING] Move `ledger_id` from nested `balance` struct to top level in /transfer/ledger/get response

## OpenAPI Schema Changes
### 2020-09-14_1.565.0
- Removed `deposit_switch` from the `products` field in the `/link/token/create` request
- Deprecated DepositSwitch endpoints, requests and response

### 2020-09-14_1.564.0
- add `/issues/get`, `/issues/search`, and `/issues/subscribe` for Support API endpoints.

### 2020-09-14_1.563.0
- Update fields on `item` object in `/item/get` response
  - Add `consented_use_cases` field
  - Add `consented_data_scopes` field
  - Add `created_at` field
  - Update descriptions for `consented_products` and `consent_expiration_time` fields
- Add `/consent/events/get` endpoint

### 2020-09-14_1.157.1
- Internal changes

### 2020-09-14_1.157.0
  - (pre-release) Add `facial_analysis` to the `analysis` within each `selfie_check.selfies` object in the response of all of the identity verification endpoints:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.156.1
- Update `account type schema` link to reference the correct URL.

### 2020-09-14_1.562.0
- Add `data_sources` object to the `/investments/auth/get` response
    - `data_sources` object contains the `numbers`, `owners`, and `holdings` fields

### 2020-09-14_1.560.0
- Add `pay_by_bank` to product enum list

### 2020-09-14_1.558.0
- Add `liveness_check` to the `analysis` within each `selfie_check.selfies` object in the response of all of the identity verification endpoints:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.557.2
- Internal changes only

### 2020-09-14_1.557.1
- Internal changes only

### 2020-09-14_1.557.0
- Add `ledger_id` to /transfer/ledger/get response

# 27.0.0
- Updating to OAS 2020-09-14_1.556.0

## Breaking changes in this version

### 2020-09-14_1.548.0
- [BREAKING] Changed fields of `CraMonitoringGetResponse` to be simple `objects` instead of `arrays`
- [BREAKING] Moved `income_sources` to the `income` module in the response

### 2020-09-14_1.545.0
- [BREAKING] Rename network attributes to network insights in the `cra/check_report/network_insights/get` schemas

### 2020-09-14_1.543.2
- [Breaking] Added `data_breach` report type to BeaconReport response object

### 2020-09-14_1.540.2
- [Breaking] Updated `document_status` field in `identity/document/upload` to include parsing_type

### 2020-09-14_1.535.0
- [Breaking for Go] Updated `consumer_report_user_identity` field in `/user/update` to be required to reflect actual API behavior.

## OpenAPI Schema Changes
### 2020-09-14_1.556.0
- Added plural named array fields to `BaseReportAccountInsights` in  /cra/base_report/get

### 2020-09-14_1.555.0
- Add `require_all_items` field to /asset_report/create

### 2020-09-14_1.554.0
- Add `sector` and `industry` properties to the `Security` model.

### 2020-09-14_1.553.0
- Add `ISSUE_RESOLVED` webhook

### 2020-09-14_1.552.0
- Add `ytd_amount` to `PaystubOverrideEarningsTotal` in /credit/payroll_income/get

### 2020-09-14_1.551.0
- Internal changes only

### 2020-09-14_1.550.0
- Add `/fdx/recipient` and `/fdx/recipients` endpoints

### 2020-09-14_1.549.0
- Made fields required instead of omitempty for CRA Income Insights Transactions

### 2020-09-14_1.548.4
- Set CreditAmountWithCurrency fields as required

### 2020-09-14_1.548.3
- Added missing `LOGIN_REPAIRED` enum value to possible webhook codes for `/sandbox/item/fire_webhook` request in order to match endpoint description.

### 2020-09-14_1.548.2
- [BREAKING] Moved `forecasted_monthly_income` to be a level higher.

### 2020-09-14_1.548.1
- Made the fields in account_insights array fields as required.

### 2020-09-14_1.548.0
- [BREAKING] Changed fields of `CraMonitoringGetResponse` to be simple `objects` instead of `arrays`
- [BREAKING] Moved `income_sources` to the `income` module in the response

### 2020-09-14_1.547.2
- Add `cra_item_add_results` field to `results` object in `/link/token/get` response.

### 2020-09-14_1.547.1
- Increase `/wallet/transactions/list` cursor size to 1024 characters.

### 2020-09-14_1.547.0
- Add `ledger_id` to the request and response of a number of transfer endpoints.

### 2020-09-14_1.546.0
- Added `WalletTransactionRelation` object.
- Added `related_transactions` field to WalletTransaction object.

### 2020-09-14_1.545.3
- Some description updates to CRA Base Report fields

### 2020-09-14_1.545.2
- Updated phone number examples in Identity Verification endpoints.

### 2020-09-14_1.545.1
- Add `update.item_ids` field to `/link/token/create` request.

### 2020-09-14_1.545.0
- [BREAKING] Rename network attributes to network insights in the `cra/check_report/network_insights/get` schemas

### 2020-09-14_1.544.0
- Added `is_shareable` field to the `/identity_verification/retry` endpoint

### 2020-09-14_1.543.2
- [Breaking] Added `data_breach` report type to BeaconReport response object

### 2020-09-14_1.543.1
- Added `consumer_statement` field to `Account` in `BaseReport`
- make `warnings` for BaseReportGetResponse required

### 2020-09-14_1.543.0
- Add `/network_insights/report/get`

### 2020-09-14_1.542.0
- Added `error_code_reason` field to plaidError

### 2020-09-14_1.541.1
- Add `update.user` field to `/link/token/create` request.

### 2020-09-14_1.541.0
- (pre-release) Add `reauthorization_enabled` field to /link/token/create request

### 2020-09-14_1.540.2
- [Breaking] Updated `document_status` field in `identity/document/upload` to include parsing_type

### 2020-09-14_1.540.1
- Added `MonitoringInsightsWebhook`
- Added `webhook` field in `cra/monitoring_insights/subscribe`

### 2020-09-14_1.540.0
- Added `file_type` field to `/credit/payroll_income/risk_signals/get`

### 2020-09-14_1.539.0
- Add `authorization_usage` field to the `transfer/metrics/get` response

### 2020-09-14_1.538.0
- Added cra/monitoring_insights/subscribe
- Added cra/monitoring_insights/unsubscribe
- Added cra/monitoring_insights/get

### 2020-09-14_1.537.0
- Added depository_accounts to Beacon
- Added event_date to BeaconReports

### 2020-09-14_1.536.0
- Internal changes only

### 2020-09-14_1.535.3

- Added missing values to `PlaidErrorType` enum.

### 2020-09-14_1.535.2
- Make some `CraBankIncomeSummary` fields visible.
-
### 2020-09-14_1.535.1

### 2020-09-14_1.535.0
- [Breaking for Go] Updated `consumer_report_user_identity` field in `/user/update` to be required to reflect actual API behavior.

### 2020-09-14_1.534.7
- Add `stated_account_number_enabled` to `investments_auth` in `LinkTokenCreateRequest`

### 2020-09-14_1.534.6
- [Breaking] Updated base report endpoints and objects to include `cra` prefix

### 2020-09-14_1.534.5
- Add `enable_multi_item_link` field to `/link/token/create`

### 2020-09-14_1.534.4
- Undeprecate `/identity/match`'s `legal_name.is_business_name_detected`

# 26.0.0
- Updating to OAS 2020-09-14_1.534.3

## Breaking changes in this version
### 2020-09-14_1.532.2
- [Breaking] Rename `/cra/check_report/network_attributes/get` to `/cra/check_report/network_insights/get`

### 2020-09-14_1.528.0
- [Breaking] Renamed `/user_account/session/get` operationId `sessionGet` to `userAccountSessionGet` for consistency with existing API naming scheme.

### 2020-09-14_1.527.0
- [Breaking] Removed `development.plaid.com` as a valid server and updated docs to remove references to Development, due to the decomissioning of the Development environment

### 2020-09-14_1.526.0
- [Breaking] Renamed `/user_account/session/get` operationId `sessionGet` to `userAccountSessionGet` for consistency with existing API naming scheme.

## OpenAPI Schema Changes
### 2020-09-14_1.534.3
- Add 'Beacon' to product enum list and make available in `/link/token/create` products

### 2020-09-14_1.534.2
- Mark some `BaseReportAccountInsights` fields as optional.

### 2020-09-14_1.534.1

- Internal changes only

### 2020-09-14_1.533.1
- Add `user_action_required` to transfer authorization's `decision` enum.
- Add `authorization_id` to transfer object in `/link/token/create` request.

### 2020-09-14_1.533.0
- Made `user` request field optional in `beacon/user/update`

### 2020-09-14_1.532.4
- fix `/cra/check_report/pdf/get` external doc url

### 2020-09-14_1.532.3
- Docs updates

### 2020-09-14_1.532.2
- [Breaking] Rename `/cra/check_report/network_attributes/get` to `/cra/check_report/network_insights/get`

### 2020-09-14_1.532.1

- Internal changes only

### 2020-09-14_1.531.1
- Update idempotency key expiration time to 48 hours in `virtual-accounts/#wallet-transaction-execute-request-idempotency-key`

### 2020-09-14_1.531.0
- Add `balance_plus` to `products` in `LinkTokenCreateRequest`
- Add `balance_plus` to `additional_consented_products` in `LinkTokenCreateRequest`

### 2020-09-14_1.530.0
- Add `/user/remove` endpoint

### 2020-09-14_1.529.0
- Added `/sandbox/user/reset_login` endpoint

### 2020-09-14_1.528.0
- Added `beacon/user/account_insights/get` endpoint
- Updated `description`field for `access_tokens` in `beacon/user/create` and `beacon/user/update` requests
- [Breaking] Renamed `/user_account/session/get` operationId `sessionGet` to `userAccountSessionGet` for consistency with existing API naming scheme.

### 2020-09-14_1.527.0
- [Breaking] Removed `development.plaid.com` as a valid server and updated docs to remove references to Development, due to the decomissioning of the Development environment

### 2020-09-14_1.526.0
- [Breaking] Renamed `/user_account/session/get` operationId `sessionGet` to `userAccountSessionGet` for consistency with existing API naming scheme.

# 25.0.0
- Updating to OAS 2020-09-14_1.525.1

## Breaking changes in this version

### 2020-09-14_1.525.1
[Breaking] Renamed `bank_income` to `report` in the `cra/check_report/income_insights/get` response

### 2020-09-14_1.520.0

- [Breaking] Contains fixes to Balance Plus (beta):
  - [Breaking] Convert `risk_level` string to an enum object `RiskLevel`.
  - [Breaking] Adds missing `required` labels
## OpenAPI Schema Changes
### 2020-09-14_1.525.1
[Breaking] Renamed `bank_income` to `report` in the `cra/check_report/income_insights/get` response

### 2020-09-14_1.524.1

- Remove `minLength` validations from several attributes. Fixes multiple validation bugs in the ruby client libraries which do not handle `nil` gracefully before this change.

### 2020-09-14_1.524.0

- Add transfer refund event types to TransferEventType enum.

### 2020-09-14_1.523.0

- Added support for the `layer` product.

### 2020-09-14_1.522.0

- Added support for the `/user_account/session/get` API.

### 2020-09-14_1.521.0

- Internal changes only

### 2020-09-14_1.520.0

- [Breaking] Contains fixes to Balance Plus (beta):
  - [Breaking] Convert `risk_level` string to an enum object `RiskLevel`.
  - [Breaking] Adds missing `required` labels to certain fields within `BalancePlusAttributes`, `AccountsBalanceGetResponsePaymentRiskAssessment`, `AccountsBalanceGetRequestPaymentDetails`, and `RiskReason`.
  - Adds missing `additionalProperties` field to `BalancePlusAttributes`
  - Fix incorrect response example for Balance Plus
  - Docs updates for Balance Plus

### 2020-09-14_1.519.0

- Add `rtp` to network options in `/transfer/intent/create`
- Added `access_tokens` field to `/beacon/user/create` and `/beacon/user/update` requests
- Added `item_ids` to `/beacon/user/*` responses

### 2020-09-14_1.518.9

- Update `description` field for `decision_rationale` in `transfer/authorization/create` response

### 2020-09-14_1.518.8

- Fix incorrect documentation for ENTITY_SCREENING: STATUS_UPDATED webhook which wrongly documented `screening_id` instead of `entity_screening_id` in the payload.

### 2020-09-14_1.518.7

- Internal changes only

### 2020-09-14_1.518.6

- Add `add_ons` in cra/check_report/pdf/get

### 2020-09-14_1.518.5

- Internal changes only

### 2020-09-14_1.518.4

- Add `Recall` as a possible Virtual Account wallet transaction type

### 2020-09-14_1.518.3

- Internal changes only

### 2020-09-14_1.518.2

- Documentation edits to cra endpoints
- Add `income-sensitive repayment` to StudentRepaymentPlan and update description for repayment plan type

### 2020-09-14_1.518.1

- Documentation edits to cra endpoints
- Add item, account, and transaction IDs to `/cra/base_report/get` response

### 2020-09-14_1.518.0

- Add several cra related properties to `/user/create` and `/link/token/create`

### 2020-09-14_1.517.7

- Add `cra/check_report/pdf/get` endpoint

### 2020-09-14_1.517.6

- Add `cra/check_report/base_report/get` endpoint

### 2020-09-14_1.517.5

- Add `error_message` to `document_metadata` object for `credit/payroll_income/get` and `credit/bank_statements/uploads/get`

### 2020-09-14_1.517.4

- Add `production` to the `secrets` object in `/partner/customer/create` response and deprecate `development`

### 2020-09-14_1.517.3

- Add new enums to `canonical_description` in `credit/payroll_income/get`: `RETIREMENT`, `GIG ECONOMY`, and `STOCK COMPENSATION`

### 2020-09-14_1.517.2

- Added `ITEM: EVENTS` webhook and example to documentation

### 2020-09-14_1.517.1

- Added `public_tokens` on `SESSION_FINISHED` webhook
- Deprecated `public_token` on `SESSION_FINISHED` webhook
- Added `ITEM_ADD_RESULT` webhook

# 24.0.0
- Updating to OAS 2020-09-14_1.517.0

## Breaking changes in this version
### 2020-09-14_1.517.0
- [Breaking] Update `onExit` field type in `/link/token/get` response from `LinkSessionExit` to `LinkSessionExitDeprecated`


## OpenAPI Schema Changes
### 2020-09-14_1.517.0
- [Breaking] Update `/link/token/get` response structure

### 2020-09-14_1.516.0
- Internal changes only

### 2020-09-14_1.515.0
- Added `/cra/loans/applications/register`
- Added `/cra/loans/register`
- Added `/cra/loans/update`
- Added `/cra/loans/unregister`

### 2020-09-14_1.514.2
- Added `days_since_first_observed transaction` as a field in the Account Risk Insights response.

### 2020-09-14_1.514.1
- Update `risk_profile_key`and `RiskProfile` description

### 2020-09-14_1.514.0
- Added `transfer/authorization/cancel` endpoint

### 2020-09-14_1.513.0
- Added `consumer_report/pdf/get` endpoint

### 2020-09-14_1.512.0
- Added support for address and date of birth in `/payment_initiation/payment/reverse` request.

### 2020-09-14_1.511.0
- Added `user_token` to `link/token/get` response metadata
- Internal changes

### 2020-09-14_1.510.2
- Added `include_insights` to `/credit/relay/get` request
-
### 2020-09-14_1.510.1
- Add `database_insights_pending` as a potential enum value to `LinkDeliveryVerificationStatus` and `LinkSessionSuccessMetadataAccount.VerificationStatus`.
- Remove `database_insights_pass`, `database_insights_pass_with_caution` and `database_insights_fail` as potential values from `LinkDeliveryVerificationStatus` and `LinkSessionSuccessMetadataAccount.VerificationStatus`

### 2020-09-14_1.510.0
- Internal changes only

### 2020-09-14_1.509.4
- Internal changes only

### 2020-09-14_1.509.3
- Update description of transfer authorization decision code `MANUALLY_VERIFIED_ITEM`

### 2020-09-14_1.509.2
- Fixes to `RemovedTransaction` object definition: set `additionalProperties` explicitly to true and list `account_id` and `transaction_id` as `required`.

### 2020-09-14_1.509.1
- add `SMS_MICRODEPOSITS_VERIFICATION` to the `webhook_code` field of `/sandbox/item/fire_webhook`

### 2020-09-14_1.509.0
- Add `supports_payment_consents` to institution's `payment_initiation_metadata`.

# 23.0.0
- Updating to OAS 2020-09-14_1.508.0

## Breaking changes in this version
### 2020-09-14_1.504.2
- [Breaking] Update `network` field type in `/transfer/recurring/create` request from `TransferACHNetwork` to `TransferRecurringNetwork` as recurring now supports rtp.
- [Breaking] Update `network` field type in `RecurringTransfer` and `RecurringTransferNullable` from `TransferACHNetwork` to `TransferRecurringNetwork` as recurring now supports rtp.

## OpenAPI Schema Changes
### 2020-09-14_1.508.0
- Add new fields to `/cra/bank_income/get` endpoint

### 2020-09-14_1.507.3
- Add `paystub` and `w2` values to custom sandbox configuration schema

### 2020-09-14_1.507.2
- Mark `/transfer/balance/get` endpoint deprecated

### 2020-09-14_1.507.1
- Update `funds_available` description

### 2020-09-14_1.507.0
- Add `funds_available` transfer status and transfer event type

### 2020-09-14_1.506.0
- Add `statements` to the `options` field in the request object for `/sandbox/public_token/create` endpoint

### 2020-09-14_1.505.1
- Internal changes only

### 2020-09-14_1.505.0
- Add `profile` product

### 2020-09-14_1.504.2
- [Breaking] Update `network` field type in `/transfer/recurring/create` request from `TransferACHNetwork` to `TransferRecurringNetwork` as recurring now supports rtp.
- [Breaking] Update `network` field type in `RecurringTransfer` and `RecurringTransferNullable` from `TransferACHNetwork` to `TransferRecurringNetwork` as recurring now supports rtp.

### 2020-09-14_1.504.1
- Documentation updates for `/transactions/sync` and Database Match / Database Insights (beta).

### 2020-09-14_1.504.0
- Add new fields to `/transactions/sync` and `/processor/transactions/sync` endpoints

### 2020-09-14_1.503.6
- [Breaking change for Go client library] Make `start_date` and `end_date` required in the `statements` object for the `/link/token/create` endpoint

### 2020-09-14_1.503.5
- Improve description for `RiskCheckIdentityAbuseSignals`

# 22.0.1
- Updating to OAS 2020-09-14_1.503.4

## OpenAPI Schema Changes
### 2020-09-14_1.503.4
- Improve description for `TransferNetworkTraceID`

### 2020-09-14_1.503.3
- Update description for `TransferNetworkTraceID`

### 2020-09-14_1.503.2
- Change `forecasted_average_monthly_income_prediction_intervals` to plural.

### 2020-09-14_1.503.1
- Add `has_more` field to /transfer/event/list and /transfer/event/sync to indicate there are more events to be pulled

### 2020-09-14_1.503.0
- Add new `/cra/base_report/create` endpoint

# 22.0.0
- Updating to OAS 2020-09-14_1.502.4

## Breaking changes in this version
- [Breaking] Update `network` field type in `/transfer/recurring/create` request from `TransferNetwork` to `TransferACHNetwork` since recurring currently only works for ACH.
- [Breaking] Update `network` field type in `RecurringTransfer` and `RecurringTransferNullable` from `TransferNetwork` to `TransferACHNetwork` since recurring currently only works for ACH.

## OpenAPI Schema Changes
### 2020-09-14_1.502.4
- Add `sms_microdeposits_verification_enabled` to `auth` object inside `/link/token/create` calls.

### 2020-09-14_1.502.3
- Added descriptions for `vested_quantity` and `vested_amount` fields for `investments/holdings/get`
- Removed description for `vested_quantity` and `vested_amount` fields for `HoldingsOverride` object (for sandbox)

### 2020-09-14_1.502.2
- [Breaking] Update `network` field type in `/transfer/recurring/create` request from `TransferNetwork` to `TransferACHNetwork` since recurring currently only works for ACH.
- [Breaking] Update `network` field type in `RecurringTransfer` and `RecurringTransferNullable` from `TransferNetwork` to `TransferACHNetwork` since recurring currently only works for ACH.

### 2020-09-14_1.502.1
- Update description for `/item/remove` and `/asset_report/remove`

### 2020-09-14_1.502.0
- Add `client_report_id` fields to `/link/token/create` and `/cra/base_report/get`

### 2020-09-14_1.501.2
- Updating `insights` field in `/cra/partner_insights/get` response to contain both numerical and string values

### 2020-09-14_1.501.1
- Enable original description for all customers on `/transactions/get` endpoint

### 2020-09-14_1.501.0
[Breaking change for Go client library] Mark `address` field in `/beacon/user/create` as optional

### 2020-09-14_1.500.0
- Remove `prime_trust` processor partner

### 2020-09-14_1.499.2
- Fix broken link from previous update

### 2020-09-14_1.499.1
- Updated doc url for some Transfer and processor endpoints to support documentation reorganization
- Minor documentation updates and clarifications

### 2020-09-14_1.499.0
- [Breaking change for Go client library] Make `account_id` optional in `/transactions/recurring/get` endpoint

### 2020-09-14_1.489.3
- Update description of `network_trace_id`

### 2020-09-14_1.489.2
- Correct documentation to indicate that `assets` is not supported in the `additional_consented_products` field
- Remove `additionalProperties: true` incorrectly applied to `transferIntentGet` object and missed in `2020-09-14_1.352.0`. This will result in more strict type checking for this object, but should not be a breaking change.

### 2020-09-14_1.498.1
- Enable original description for all customers

### 2020-09-14_1.498.0
- Add `POST /beacon/account_risk/v1/evaluate` endpoint

### 2020-09-14_1.497.0
- Add `institution_id` to `processor/account/get` endpoint.

### 2020-09-14_1.496.5
- Update the description and enum values for `linked_services` in the response of all of the identity verification endpoints:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.496.4
  Add `POST /beacon/user/history/list`

### 2020-09-14_1.496.3
- Add `timestamp` to the beacon user's `audit_trail` object
- Add `version` to the beacon user object.

# 21.0.0
- Updating to OAS 2020-09-14_1.496.2

## Breaking changes in this version

- [Breaking] Introduce a new `AssetReportAccountBalance` object which duplicates the existing `AccountBalance` object with an additional `margin_loan_amount` field. Updated `AccountAssets.balances` to return the new `AssetReportAccountBalance` object instead of the existing `AccountBalance` object.

## OpenAPI Schema Changes
### 2020-09-14_1.496.2
- Adds prediction interval to `/cra/bank_income/get`

### 2020-09-14_1.496.1
- Update the descriptions for `risk_level` and `score` in `/accounts/balance/get`

### 2020-09-14_1.496.0
- Add `verification_insights` object to `Account` (closed beta feature - Database Insights)
- Add `database_insights_pass`, `database_insights_pass_with_caution`, and `database_insights_fail` as new values for `verification_status` field (closed beta feature - Database Insights)

### 2020-09-14_1.495.2
- Add `pending idr` to student loan liability statuses

### 2020-09-14_1.495.1
- Add `processor_identity` product

### 2020-09-14_1.494.1
- Mark `wire_details` as nullable in the transfer object

### 2020-09-14_1.494.0
- Add `vested_quantity` and `vested_value` fields to the `Holding` object.

### 2020-09-14_1.493.0
- Add `POST /cra/partner_insights/get`

### 2020-09-14_1.492.1
- Added documentation for the `HOSTED_VERIFICATION` webhook.
- Add `wire` to request and response of `/transfer/authorization/create`

### 2020-09-14_1.492.0
- Remove `page_count`, `name`, and `status` fields from Identity Document Upload's document metadata.

# 20.0.0
- Updating to OAS 2020-09-14_1.491.3

## Breaking changes in this version

- [Breaking] Introduce a new `AssetReportAccountBalance` object which duplicates the existing `AccountBalance` object with an additional `margin_loan_amount` field. Updated `AccountAssets.balances` to return the new `AssetReportAccountBalance` object instead of the existing `AccountBalance` object.

## OpenAPI Schema Changes
### 2020-09-14_1.491.3
- Increase max length of description field on `/transfer/intent/create` from 8 to 15

### 2020-09-14_1.491.2
- Added documentation for the `securities.type` field in `investments/holdings/get` and `investments/transactions/get` endpoints.

### 2020-09-14_1.491.1
- Add new `no_data` type to `name` and `date_of_birth` fields in `documentary_verification.documents[].analysis.extracted_data` in the response of all of the identity verification endpoints:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.491.0
- Add `identity` object to `link/token/create` request body

### 2020-09-14_1.490.0
- Add `events` field to the `sessions` parameter in the `/link/token/get` response

### 2020-09-14_1.489.1
- Mark optional `scope` and `reference` fields in `/payment_initiation/consent/payment/execute` as nullable

### 2020-09-14_1.489.0
- Add optional `scope` and `reference` fields to `/payment_initiation/consent/payment/execute`

### 2020-09-14_1.488.0
- Add optional `item_ids` field to the request of `credit/payroll_income/get` and `credit/bank_statements/uploads/get`

### 2020-09-14_1.487.2
- Add `num_1099s_uploaded` to `document_income_results` object in `/credit/sessions/get` response

### 2020-09-14_1.487.1
- Correct the Document Income Verification `parsing_config` enum used by `/link/token/create` to contain `risk_signals` instead of `fraud_risk` to match the actual API implementation.
- Dcumentation updates to reflect updates to Signal, including that new Items with Signal should now be created with `signal` in `/link/token/create` instead of using `/signal/prepare`.

### 2020-09-14_1.487.0
- [Breaking] Introduce a new `AssetReportAccountBalance` object which duplicates the existing `AccountBalance` object with an additional `margin_loan_amount` field. Updated `AccountAssets.balances` to return the new `AssetReportAccountBalance` object instead of the existing `AccountBalance` object.
- Add `vested_quantity` and `vested_value` fields to the `AssetReportInvestments` object.

### 2020-09-14_1.486.1
- Update `bank_income_sources` in CRA Bank Income Get to be required in response since the empty array is being omitted.

### 2020-09-14_1.486.0
- Add `requires_real_time_balance_refresh`, `risk_reasons`, `attributes`, `balance_last_updated`, and `score` fields to `/accounts/balance/get` endpoint

# 19.0.0
- Updating to OAS 2020-09-14_1.485.1

## Breaking changes in this version
- Most usage of index signatures has been removed. This will allow for stricter types and improved type safety for a better developer experience.
  - For versions `19.0.0` and beyond, Plaid recommends updating to the latest version of `plaid-node` to access the latest type definitions.
    - In most cases, updating to the latest version of `plaid-node` will not require code changes - available fields should be explicitly defined on the provided types.
  - When upgrading from `<19.0.0`, there is a small chance that code depending on properties that previously were not explicitly defined on a type may need to be updated. To do so:
    - Identify properties that the index signature previously covered.
    - Identify uses of these properties in your code.
    - Refactor your code. Some possible solutions include:
      - No longer using these properties.
      - Defining a new type that re-introduces index signatures via type intersection. For example:
        ```typescript
        type ExtendedSandboxPublicTokenCreateResponse = SandboxPublicTokenCreateResponse & { [key: string]: any; }
        ```
      - Using type assertions. For example, if your code previously relied on a string property `foo` of `SandboxPublicTokenCreateResponse`:
        ```typescript
        type ExtendedSandboxPublicTokenCreateResponse = SandboxPublicTokenCreateResponse & { foo: string }

        const response = await plaidClient.sandboxPublicTokenCreate(request);

        if ((response.data as any).foo != null) {
          const { foo } = response.data as ExtendedSandboxPublicTokenCreateResponse;
        }
        ```
  - If you are unable to update `plaid-node`, previous versions of `plaid-node` will not have index signatures removed. If you wish to improve type safety, consider using type assertions and defining custom types based on the types available in the currently-used version of `plaid-node` (See the example above for a suggested approach).

## OpenAPI Schema Changes
### 2020-09-14_1.485.1
- Update `legal_name` description in `user` object in `/link/token.create` request

# 18.3.0
- Updating to OAS 2020-09-14_1.485.0

## OpenAPI Schema Changes
### 2020-09-14_1.485.0
- Add `/processor/liabilities/get` endpoint

### 2020-09-14_1.484.1
- Add `/identity_verification/autofill/create` (closed beta)

### 2020-09-14_1.484.0
- Add `/statements/refresh` endpoint

### 2020-09-14_1.483.2
- Add `/beacon/duplicate/get` route

### 2020-09-14_1.483.1
- Internal changes only

### 2020-09-14_1.483.0
- Added net new fields to StatementsAccount object: `account_mask`, `account_subtype`, `account_official_name`

# 18.2.0
- Updating to OAS 2020-09-14_1.482.3

## OpenAPI Schema Changes
### 2020-09-14_1.482.3
- Update `description` description for `/transfer/create`

### 2020-09-14_1.482.2
- Update /credit/relay/get response example

### 2020-09-14_1.482.1
- Update `funding_account_id` description for `/transfer/intent/create`

### 2020-09-14_1.482.0
- Adds a new field `payment_details` to `/accounts/balance/get` request
- Adds a new field `payment_risk_assessment` to `/accounts/balance/get` response

### 2020-09-14_1.481.1
- Update `USER_ACCOUNT_REVOKED` description and set to visible

### 2020-09-14_1.481.0
- Add `available` to balance object in `wallet/get` and `wallet/list` response

### 2020-09-14_1.480.1
- Documentation-only change to Investments `Security` object for new fields and sandbox availability

### 2020-09-14_1.480.0
- Add `phone_number` to `/transactions/enrich` response

### 2020-09-14_1.479.0
- [Breaking change for Go client library] Make `street` and `city` optional in the address attribute of `identity_verification/create`

### 2020-09-14_1.478.4
- Add `registration_number` to `/partner/customer/create` request

### 2020-09-14_1.478.3

### 2020-09-14_1.478.2
- Deprecate `funding_account_id` from `/transfer/recurring/create` request

### 2020-09-14_1.478.1
- Description-only changes to support Hosted Link (beta)

### 2020-09-14_1.478.0
- Add `market_identifier_code` and `option_contract` fields in the Security (investment) object
- `option_contract` object contains `contract_type`, `expiration_date`, `strike_price`, and `underlying_security_ticker`

### 2020-09-14_1.477.1
- Changes `last_user_modified_date` to `last_user_modified_datetime` on transaction stream object.

### 2020-09-14_1.477.0
- Bug fix nullability definitions for `/beacon/user/create` and `/beacon/user/update` request payloads

### 2020-09-14_1.476.1
- Update Recurring Transaction description

### 2020-09-14_1.476.0
- Add `/beacon/user/update`

### 2020-09-14_1.475.0
- Add `/beacon/report_syndication/get` route

### 2020-09-14_1.474.4
- Add Statements Refresh webhook

### 2020-09-14_1.474.3
- Internal changes only

### 2020-09-14_1.474.2
- Deprecate `credit_funds_source` in `/transfer/authorization/create` request

### 2020-09-14_1.474.1

- Added `identity_match` to Products schema object

# 18.1.0
- Updating to OAS 2020-09-14_1.474.0
- Updated axios from v1.5 to v1.6

## OpenAPI Schema Changes
### 2020-09-14_1.474.0

- Added `statements/refresh` endpoint

### 2020-09-14_1.473.0

- Add Beacon webhooks

### 2020-09-14_1.472.0

- Change client library visibility of `options.transactions.days_requested` field for `/link/token/create` and `/sandbox/public_token/create`
- Add `options.days_requested` field to `/transactions/get` and `/transactions/sync`

### 2020-09-14_1.471.0

[Breaking change for Go client libraries] Make `products` field in `/institutions/search` request optional to fix https://github.com/plaid/plaid-ruby/issues/476

### 2020-09-14_1.470.1

- Bug fixes and improvements

# 18.0.0
- Updating to OAS 2020-09-14_1.470.0

## Breaking changes in this version

- Update date format in Base reports

## OpenAPI Schema Changes
### 2020-09-14_1.470.0
- Add balance insights firleds to CRA Base Reports

### 2020-09-14_1.469.1
- Change visibility of `/transactions/recurring/streams/...` endpoints

### 2020-09-14_1.469.0
- Update date format in Base reports

### 2020-09-14_1.468.0
- [Breaking change for Go client library] Mark `income_verification.access_tokens` and `access_token` nullable in `link/token/create` request, to match the actual behavior of the API.
- Add  `other` to `account_filters` in `link/token/create` request

### 2020-09-14_1.467.0
- Change `/transactions/recurring/streams/merge` and `/transactions/recurring/streams/update` return type

### 2020-09-14_1.466.0
- Add `/transactions/recurring/streams/create`, `/transactions/recurring/streams/merge`, and `/transactions/recurring/streams/update` endpoints

### 2020-09-14_1.465.0
- [Breaking change for Go client library] Mark `products`, `required_if_supported_products`, `optional_products`, `additional_consented_products`, and `user.ssn` as nullable in `/link/token/create` request.
- Set `minLength` for `client_name`, `language`, `access_token`, and `user.client_user_id` in `/link/token/create` request, to match actual validation behavior of the API.

### 2020-09-14_1.464.1
- Add `webhook_code` to `/sandbox/income/fire_webhook`
- Change `verification_status` to be an optional field in `/sandbox/income/fire_webhook`

### 2020-09-14_1.464.0
- Add `/processor/signal/prepare` endpoint.

### 2020-09-14_1.463.7
- Internal changes only

### 2020-09-14_1.463.6
- Add `database_matched` to `verification_status` for database matched items.

### 2020-09-14_1.463.5
- Add `hosted_link.url_lifetime_seconds` to `/link/token/create` request

### 2020-09-14_1.463.4
- Add `database_match_enabled` field to `auth` object in `link/token/create`

### 2020-09-14_1.463.3
- Mark `RecurringInsightsStream` fields `is_active`, `merchant_name`, and `average_days_apart` as required.

### 2020-09-14_1.463.2
- Add `user_id` into the webhook schema for `AssetsProductReadyWebhook`

### 2020-09-14_1.463.1
- [Breaking change for Go client library] Mark `access_token` and `account_id` required in `/transfer/create`, to match the actual behavior of the API.

### 2020-09-14_1.463.0
- Add is_user_modified and last_user_modified_date to TransactionStream

### 2020-09-14_1.462.0
- Update `/beta/transactions/user_insights/v1/get` endpoint with recurring transactions and feature updates.

### 2020-09-14_1.461.2
- Clean up description for transfer refund simulate route.

### 2020-09-14_1.461.1
- Remove `client_id` and `secret` from required param list of `/transfer/ledger/distribute`

### 2020-09-14_1.461.0
- Add `/beacon/user/review` route for updating the status of Beacon Users

### 2020-09-14_1.460.0
- Permissions manager API: bug fix: update `date` field in ConnectedApplication schema to `date-time` to match API behavior
- Permissions manager API: add `/item/application/unlink` endpoint

### 2020-09-14_1.459.2
- Do not support .docx or .doc file for `/transfer/diligence/document/upload`

### 2020-09-14_1.459.1
- Make `products` request parameter for `/partner/customer/create` optional.

### 2020-09-14_1.459.0
- Add route `/transfer/ledger/distribute`

### 2020-09-14_1.458.1
- Refunds start processing after 4 days (not 3 days).

### 2020-09-14_1.458.0
- Remove `account_ids` parameter `/processor/transactions/get` options object
- Change `accounts` response field for `/processor/transactions/get` to `account`

### 2020-09-14_1.457.4
Add BASE_REPORT_WARNING warning type

### 2020-09-14_1.457.3
Add `BE` to the list of available countries

### 2020-09-14_1.457.2
- Add `access_tokens` field to `/link/token/create` request

### 2020-09-14_1.457.1
- Clean up description for transfer ledger simulate routes.


# 17.0.0

- Updating to OAS 2020-09-14_1.457.0

## Breaking changes in this version

- Remove `user_token` field from `asset_report/create` request.
- Renamed `TransactionsEnrichGetRequest` and `TransactionsEnrichGetResponse` objects to `TransactionsEnrichRequest` and `TransactionsEnrichResponse`.

## OpenAPI Schema Changes

### 2020-09-14_1.457.0

- Remove `account_ids` parameter from `/processor/transactions/recurring/get` request

### 2020-09-14_1.456.0

- Add `hosted_link.completion_redirect_uri` to `link/token/create` request

### 2020-09-14_1.455.2

- Deprecate max_single_transfer_amount and max_monthly_amount in /transfer/configuration/get response.
- Deprecate monthly_transfer_volume in /transfer/metrics/get response.

### 2020-09-14_1.455.1

- Update documentation for `/credit/payroll_income/parsing_config/update`

### 2020-09-14_1.455.0

- Add new /sandbox/transfer/refund/simulate route to simulate refund events in sandbox.

### 2020-09-14_1.454.0

- Add `is_investments_fallback_item` field to `/investments/holdings/get` and `/investments/transactions/get` responses

### 2020-09-14_1.453.0

- Add `/credit/payroll_income/parsing_config/update` for updating the parsing configuration for document income verficiations

### 2020-09-14_1.452.0

- Add `warnings` field to `/cra/base_report/get` response

### 2020-09-14_1.451.0

- Add `/beacon/report_syndication/list` for listing `BeaconReportSyndication` objects linked to a specific `BeaconUser`

### 2020-09-14_1.450.0

- [Breaking] Remove `user_token` field from `asset_report/create` request.

### 2020-09-14_1.449.2

- Updates `isin` and `cusip` field descriptions for new call to action.

### 2020-09-14_1.449.1

- Add new refund event types.

### 2020-09-14_1.449.0

- Add `/beacon/report/list` for listing `BeaconReport` objects created for a specific `BeaconUser`

### 2020-09-14_1.448.0

- Make `publisher` field from `FDXNotifications` as optional

### 2020-09-14_1.447.0

- Mark `fraud_amount` as nullable for `BeaconReport` objects in `/beacon/report/create`

### 2020-09-14_1.446.0

- Add `allow_manual_entry` field to `investments` object in `link/token/create`
- Update `/credit/freddie_mac/reports/get` return type data shape to contain one object with both VOA and VOE assets combined

### 2020-09-14_1.445.0

- Add new insights and counterparty fields for Transactions endpoints
- Deprecate legacy category fields for Transactions endpoints

### 2020-09-14_1.444.0

- Add new webhook type `AUTHORIZATION_GRANTED` to `sandbox/item/fire_webhook`

### 2020-09-14_1.443.0

- Add `RETURN` as possible Virtual Account wallet transaction type

### 2020-09-14_1.442.0

- Add `facilitator_fee` field for the Transfers endpoints

### 2020-09-14_1.441

- [Breaking change for Go client library] Update `/transfer/capabilities/get` to no longer accept payment profile token and require an `account_id` and `access_token`
- Update examples for ledger endpoints to be more realistic

### 2020-09-14_1.440.0

- Add `optional_products` parameter to `/link/token/create` request.

### 2020-09-14_1.439.0

- [Breaking] Renamed `TransactionsEnrichGetRequest` and `TransactionsEnrichGetResponse` objects to
  `TransactionsEnrichRequest` and `TransactionsEnrichResponse`.

### 2020-09-14_1.438.1

- [Breaking change for Go client library] remove `device`, `user_present` from required request param list of `/transfer/recurring/create`

### 2020-09-14_1.438.0

- Add new `/beta/transactions/user_insights/v1/get` endpoint

### 2020-09-14_1.437.0

- Remove min/max restriction of `days_requested` in OpenAPI.

### 2020-09-14_1.436.0

- Update `days_requested` to be a required field in base reports in `link/token/create`

### 2020-09-14_1.435.0

- Update `/sandbox/transfer/sweep/simulate` to mark `swept` transfers as `swept_settled`.

### 2020-09-14_1.434.0

- Added a new type of webhook for dashboard alerts, `InstitutionStatusAlertWebhook`.

### 2020-09-14_1.433.0

- Update response of `/transfer/authorizarion/create`

### 2020-09-14_1.432.0

- Update `days_requested` in `base_report` in `link/token/create` to enforce a min/max of 1/731 days

# 16.0.0

- Updating to OAS 2020-09-14_1.431.7

## Breaking changes in this version

This version does not contain breaking changes.

## OpenAPI Schema Changes

### 2020-09-14_1.431.7

- Add processor Zero Hash

### 2020-09-14_1.431.6

- Update response example of `sandbox/transfer/ledger/deposit/simulate` and `sandbox/transfer/ledger/withdraw/simulate`

### 2020-09-14_1.431.5

- Update the description of `sweep.settled` event

### 2020-09-14_1.431.4

- Update description of endpoint `/sandbox/transfer/ledger/simulate_available`

### 2020-09-14_1.431.3

- Deprecate `originator_client_id` in `/transfer/get`, `/transfer/cancel`, and `/transfer/balance/get`

### 2020-09-14_1.431.2

- Docs updates for Statements endpoints

### 2020-09-14_1.431.1

- Remove `balance` field from response of `/sandbox/transfer/ledger/simulate_available`

### 2020-09-14_1.431.0

- Add `/user/update` and update the description for consumer report user identity

### 2020-09-14_1.430.3

- Add `sandbox/transfer/ledger/deposit/simulate` and `sandbox/transfer/ledger/withdraw/simulate`

### 2020-09-14_1.430.2

- Update `transfer/sweep/list` to support filter by `trigger`

### 2020-09-14_1.430.1

- Add `transfer/ledger/withdraw` route

### 2020-09-14_1.430.0

- Add `transfer/originator/funding_account/update` route

### 2020-09-14_1.429.3

- add ledger sweep event types to `TransferEventType`

### 2020-09-14_1.429.2

- Documentation updates for `LOGIN_REPAIRED` webhook and transfer.
- Add `transfer/ledger/deposit` route

### 2020-09-14_1.429.1

- Updated /identity/match's address score threshold recommendation from 80 or above to 70 or above

### 2020-09-14_1.429.0

- [Breaking change for Go client library] For Transfer endpoints that take payment profiles as input, remove `payment_profile` field and make
  `account_id` and `access_token` mandatory. The removed field is not in use.
- Mark all payment profile-specific endpoints as `deprecated`.
- Docs updates for Transfer, including clarifying that certain request fields for `/transfer/authorization/create`
  are not currently used.
- Propagate Signal docs update from 2020-09-14_1.419.0 to all relevant endpoints.
- Add `institution_not_supported` as a property to `LinkSessionExitMetadata.Status`

### 2020-09-14_1.428.1

- Change `/credit/reports/freddie_mac/get` schema to contain new `ReportingInformationParentIdentifier` field

### 2020-09-14_1.428.0

- Add `verification_report_type` to `asset_report/create` request

### 2020-09-14_1.427.1

- Remove references to the verification `report_type` field in `asset_report/get` and `asset_report/pdf/get`

### 2020-09-14_1.427.0

- Add `/processor/account/get` route

### 2020-09-14_1.426.0

- Add `instant_microdeposits_enabled` field to `auth` object in `link/token/create`

### 2020-09-14_1.425.0

- Add `investments` field to `asset_report/get` response as part of the `items.accounts` object

### 2020-09-14_1.424.2

- Update descriptions of some Transactions endpoint fields

### 2020-09-14_1.424.1

- Add clarification to processor webhook doc that the processor can call it
- Fix `sandbox/transfer/ledger/simulate_available` doc url

### 2020-09-14_1.424.0

- Add `/sandbox/transfer/ledger/simulate_available` route

### 2020-09-14_1.423.0

- Update code of `BaseReportsErrorWebhook` to `ERROR`
- Add new enum to StudentRepaymentPlan and add to description of repayment_plan_type

### 2020-09-14_1.422.0

- Move `BaseReportsProductReadyWebhook` and `BaseReportsErrorWebhook`
- Remove `asset_report_id` and add `user_id` to `BaseReportsErrorWebhook`

### 2020-09-14_1.421.0

- Update permissible purpose code `LEGITIMATE_BUSINESS_NEED_TENANT_OTHER` to `LEGITIMATE_BUSINESS_NEED_OTHER`

### 2020-09-14_1.420.1

- Add new enums to `canonical_description` in `credit/payroll_income/get`

### 2020-09-14_1.420.0

- Add `database_match_enabled` field to `auth` object in `link/token/create`

### 2020-09-14_1.419.2

- Add `/transfer/ledger/get` route

### 2020-09-14_1.419.1

- Add `submitted` and `not_submitted` to transferDiligenceStatus

# 15.5.0

- Updating to OAS 2020-09-14_1.419.0

## OpenAPI Schema Changes

### 2020-09-14_1.419.0

- Update `/signal/decision/report` description
  - Overwriting `initiated` field is now supported and no longer returns an `INVALID_FIELD` error

### 2020-09-14_1.418.0

- Add `frequency` to `/transactions/enrich`

### 2020-09-14_1.417.0

- Remove `category`, `category_id`, `transaction_type`, `name`, `payment_meta` fields from Base Report insights

### 2020-09-14_1.416.0

- Add `card_switch` to `/link/token/create`

### 2020-09-14_1.415.0

- Add `consumer_report_permissible_purpose` to `link/token/create`

### 2020-09-14_1.414.0

- Update `currency` on `payment/reverse` and `amount_refunded` on `payment/get`

# 15.4.0

- Updating to OAS 2020-09-14_1.413.0

## OpenAPI Schema Changes

### 2020-09-14_1.413.0

- Add `statements` to `/link/token/create` request

### 2020-09-14_1.412.0

- Add `hosted_link_url` to `/link/token/create` response
- Add `hosted_link.delivery_method` to `/link/token/create`

### 2020-09-14_1.411.0

- Add `link_sessions` to `/link/token/get`
- Add `LINK:SESSION_FINISHED` webhook

# 15.3.0

- Updating to OAS 2020-09-14_1.410.1

## OpenAPI Schema Changes

### 2020-09-14_1.410.1

- Add `statements` to the list of supported Plaid products in the `/link/token/create` endpoint

### 2020-09-14_1.410.0

- add `/credit/relay/pdf/get` endpoint

### 2020-09-14_1.409.0

- Add `original_client_id` to `/transfer/balance/get`
- Mark `type` optional in `/transfer/balance/get` request

### 2020-09-14_1.408.0

- Add `status` to `document_reference` in `/credit/payroll_income/risk_signals/get`

### 2020-09-14_1.407.0

- Add `consumer_report_user_identity` to `/user/create`

### 2020-09-14_1.406.1

- Add comment explaining availability of `confidence_level` field for `/transactions/*` endpoints

### 2020-09-14_1.406.0

- Added insights fields to `/cra/base_report/get`

### 2020-09-14_1.405.0

- Update identity/match user.address such that none of the fields are required
- Add `AddressDataNullableNoRequiredFields`

### 2020-09-14_1.404.1

- Allowing null failure_reason for refunds to be displayed
-

### 2020-09-14_1.404.0

- Add `failure_reason` to `/wallet/transaction/get` and `/wallet/transaction/list` endpoint in virtual accounts.

### 2020-09-14_1.403.1

- Add `parsing_config` to `/link/token/create`

### 2020-09-14_1.403.0

- Add `failure_reason` field to refunds for failed and returned refunds

### 2020-09-14_1.402.0

- Add `area_code` match status to the response of the `identity_verification/get` and `identity_verification/list` endpoint

### 2020-09-14_1.401.0

- Add `POST /cra/bank_income/get`

### 2020-09-14_1.400.0

- Add `cra/base_report/get` endpoint

### 2020-09-14_1.399.0

- Add `base_report` field to `/link/token/create` and corresponding Base Report webhooks

### 2020-09-14_1.398.0

- Make CreditBankIncomeWebhookUpdateResponse visible

### 2020-09-14_1.397.0

- Remove extraneous `Item` field from `/processor/transactions/get` response
- Reference new `/processor/token/webhook/update` endpoint in processor Transactions routes.

### 2020-09-14_1.396.2

- Document cash management account support

### 2020-09-14_1.396.1

- Fix document capitalization of `confidence_level` field in `/transactions/enrich`

### 2020-09-14_1.396.0

- Add `/beacon/report/create`

### 2020-09-14_1.395.0

- Add `POST /beacon/user/create`
- Add `POST /beacon/user/get`

# 15.2.0

- Updating to OAS 2020-09-14_1.394.0

## OpenAPI Schema Changes

### 2020-09-14_1.394.0

- Made `/statements/list` and `/statements/download` APIs for Plaid's Statements PDF beta product available in client SDKs

### 2020-09-14_1.393.0

- Add `date_of_birth` and `address` fields to `documentary_verification.documents[].extracted_data` in the response of all of the identity verification endpoints:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.392.4

- Update the following about identity/match name, phone number, email, and address score descriptions:
  - Ensure consistent language across all fields
  - Include score recommended "match" threshold for all fields.

### 2020-09-14_1.392.3

- Update the `async_update` field description.

### 2020-09-14_1.392.2

- Mark a few response fields as always present in the identity verification API:
  - `selfie_check.selfies[].capture.image_url`
  - `selfie_check.selfies[].capture.video_url`
  - `risk_check.identity_abuse_signals`
  - `risk_check.identity_abuse_signals.synthetic_identity.score`
  - `risk_check.identity_abuse_signals.stolen_identity.score`

### 2020-09-14_1.392.1

- Documentation updates for the `/link/token/create` endpoint

### 2020-09-14_1.392.0

- Add `confidence_level` field to Counterparty and PersonalFinanceCategory for `/transactions/enrich`

### 2020-09-14_1.391.3

- Remove the `core_attributes` field in `signal_insights` of /transfer/authorization/create

### 2020-09-14_1.391.2

- Update the `pending_manual_verification` field's description in `/auth/get` response

### 2020-09-14_1.391.1

- Update the description of `/investments/transactions/get`

### 2020-09-14_1.391.0

- Update the `async_update` option to be visible in `/investments/transactions/get`

### 2020-09-14_1.390.1

- Update the `signal_insights` field's description in `/transfers/authorization/create` request

# 15.1.0

- Updating to OAS 2020-09-14_1.390.0

## OpenAPI Schema Changes

### 2020-09-14_1.390.0

- Add `transfer_id` field to `/transfers/sweep/list` request

### 2020-09-14_1.389.0

- Add `InvestmentsHistoricalUpdateWebhook`, a `HISTORICAL_UPDATE` webhook of type `INVESTMENTS_TRANSACTIONS`.

### 2020-09-14_1.388.1

- Add `status` field to a sweep object. Add `status` field to `/transfers/sweep/list` request

### 2020-09-14_1.388.0

- [Breaking] Remove `asset_report_token` as required field in `/asset_report/get` and mark as nullable

### 2020-09-14_1.387.1

- Allow empty `mask` on the `meta` field of overridden accounts in the sandbox custom user configuration object schema.

### 2020-09-14_1.387.0

- Mark `region` and `postal_code` fields as nullable in `/identity_verification/create`, `/identity_verification/retry`, and `/link/token/create`

### 2020-09-14_1.386.0

- Add payloads for processor Transactions webhooks.

### 2020-09-14_1.385.2

- Mark `next_origination_date` nullable

# 15.0.0

- Updating to OAS 2020-09-14_1.385.1

## Breaking changes in this version

- Renamed `IdentityVerificationRequestUser` object to `IdentityVerificationCreateRequestUser`

## OpenAPI Schema Changes

### 2020-09-14_1.385.1

- Add expiration time description to `transfer/authorization/create` `idempotency_key` parameter

### 2020-09-14_1.385.0

- Add `user` field to `/identity_verification/retry`
- Add `client_user_id` field to `/identity_verification/create`
- Deprecate `user.client_user_id` field in `/identity_verification/create`
- [Breaking] Renamed `IdentityVerificationRequestUser` object to `IdentityVerificationCreateRequestUser`

### 2020-09-14_1.384.0

- Remove `maxLength` constraint from `client_user_id` field for `/processor/signal/evaluate` and `/signal/evaluate` requests

### 2020-09-14_1.383.3

- Add `test_clock_id` to `transfer/authorization/create` request

### 2020-09-14_1.383.2

- Update `InvestmentsAuthOwner` title

### 2020-09-14_1.383.1

- Add `account_id` to `bank_accounts` and `transactions` in `/credit/bank_statements/uploads/get` response

### 2020-09-14_1.383.0

- Add `transfer/diligence/document/upload` endpoint

### 2020-09-14_1.382.1

- Add `amount` to `/transfer/sweep/list` request

### 2020-09-14_1.382.0

- Add `signal_insights` to `/transfer/authorization/create` request

### 2020-09-14_1.381.0

- Add definitions for `/sandbox/bank_income/fire_webhook`

### 2020-09-14_1.380.0

- Update validation `sweep_id` for `/transfers/sweep/get` to allow UUID or 8 character hexadecimal string

# 14.1.0

- Updating to OAS 2020-09-14_1.379.0

## OpenAPI Schema Changes

### 2020-09-14_1.379.0

- Add `scheme` to `/wallet/transaction/get` and `/wallet/transaction/list`

### 2020-09-14_1.378.1

- Fix issue in which `request_id` was erroneously not listed as required in `ItemActivityListResponse`

### 2020-09-14_1.378.0

- Add `reroute_to_credentials` to `/link/token/create` auth request

### 2020-09-14_1.377.0

- Add definitions for `/investments/auth/get`

### 2020-09-14_1.376.0

- Add `required_if_supported_products` to `/link/token/create` request

### 2020-09-14_1.375.0

- Add hidden `account_type` to `/transactions/enrich` request and response
- Add hidden `account_subtype` to `/transactions/enrich` request and response

### 2020-09-14_1.374.3

- Add `num_bank_statements_uploaded` to `document_income_results` object in `/credit/sessions/get` response

### 2020-09-14_1.374.2

- Add `income_source` enum to `/transactions/enrich` `counterparty_type` field

### 2020-09-14_1.374.1

- Update `oauth` descriptions for `/institutions/get` and `/institutions/search`

### 2020-09-14_1.374.0

- Add `/credit/bank_statements/uploads/get` endpoint

### 2020-09-14_1.373.0

- Add support for address and date of birth in `virtual-accounts/#wallettransactionexecute` endpoint

### 2020-09-14_1.372.3

- Modify `/transactions/enrich` field `user_id` to `client_user_id`
- Modify `/transactions/enrich` field `account_id` to `client_account_id`

### 2020-09-14_1.372.2

- Update docs for `/transactions/enrich` response to include non-null example values for `lat` and `lon` fields

### 2020-09-14_1.372.1

- Update descriptions for `PAYMENT_STATUS_EXECUTED` and `PAYMENT_STATUS_INITIATED`
- Update description for `PaymentAmountCurrency`

### 2020-09-14_1.372.0

- Add `user_id` and `account_id` fields to `/transactions/enrich` request and resposne

### 2020-09-14_1.371.4

- Update descriptions for `/credit/payroll_income/risk_signals/get` and `INCOME_VERIFICATION_RISK_SIGNALS` webhook

### 2020-09-14_1.371.3

- Add test_clock_id to `/transfer/simulate`
- [Breaking change for Go] Make `virtual_time` optional in `/sandbox/transfer/test_clock/create`

### 2020-09-14_1.371.2

- Add test_clock_id to `/sandbox/transfer/simulate` and `/sandbox/transfer/sweep/simulate` endpoints

### 2020-09-14_1.371.1

- Update `transfer/diligence/submit` copy

# 14.0.0

- Updating to OAS 2020-09-14_1.370.0

## Breaking changes in this version

This version does not contain breaking changes.

## OpenAPI Schema Changes

### 2020-09-14_1.370.0

- Add `investments/refresh` endpoint

### 2020-09-14_1.369.3

- Update `description` field in `/transfer/create` to have max length of 15

### 2020-09-14_1.369.2

- Add new `CreditBankIncomeCategory` value

### 2020-09-14_1.369.1

- Fix `/processor/transactions` routes doc links

### 2020-09-14_1.369.0

- Add `/processor/token/permissions/get` endpoint
- Add `/processor/token/permissions/set` endpoint

### 2020-09-14_1.368.2

- Add `transfer/diligence/submit` endpoint

### 2020-09-14_1.368.1

- Update `client_user_id` description for Identity Verification endpoints
- Update `user` description for Identity Match via Identity Verification Data use case

### 2020-09-14_1.368.0

- Add `/transfer/balance/get` endpoint

### 2020-09-14_1.367.0

- Added `LinkEventsWebhook` schema

### 2020-09-14_1.366.0

- Add `credit_funds_source` field for authorizations and transfers
- Make `funding_account_id` nullable in various /transfer API responses

### 2020-09-14_1.356.0

- Update `notificationsPayload.customFields` datatype from an object to an array of objects

### 2020-09-14_1.355.1

- Added `warnings` to `/processor/signal/evaluate` response.

### 2020-09-14_1.355.0

- Added `/processor/identity/match` endpoint.

### 2020-09-14_1.354.0

- Adds a `selfie_check` object to the response schema of all the identity verification endpoints:
  - `identity_verification/create`
  - `identity_verification/get`
  - `identity_verification/list`
  - `identity_verification/retry`

### 2020-09-14_1.353.1

- Update `INCOME_VERIFICATION_RISK_SIGNALS` with webhook tag

### 2020-09-14_1.353.0

- Add `ASSETS: PRODUCT_READY` and `ASSETS: ERROR` webhooks to `/sandbox/item/fire_webhook` endpoint

### 2020-09-14_1.352.0

- Removed explicit `additionalProperties: true` marker for request objects and objects used only within request objects, primarily impacting the Payment Initiation API. This will result in more strict type checking for those objects, but should not be a breaking change.

### 2020-09-14_1.351.1

- Update `transfer/authorization/create` copy

### 2020-09-14_1.351.0

- Add new `INCOME_VERIFICATION_RISK_SIGNALS` webhook

### 2020-09-14_1.350.0

- Remove `settled_amount`
- Rename `expected_settlement_schedule` as `expected_sweep_settlement_schedule`

### 2020-09-14_1.349.0

- [Breaking] Converts several types that were incorrectly typed as `number` to `integer`. In some languages, this will change the type used for this field, which may be a breaking change for some Plaid integrations. The following fields are impacted:

For all products:

- `PlaidError.status`

For Liabilities:

- `PSLFStatus.payments_made`
- `PSLFStatus.payments_remaining`

For Identity Verification and Monitor:

- `DocumentaryVerificationDocument.DocumentAnalysis.attempt`
- `EntityScreeningHitAnalysis.search_terms_version`
- `EntityWatchlistScreeningSearchTerms.search_terms_version`
- `IdentityVerificationTemplateReference.version`

The following client library languages are impacted:

- Go: Type changes from Float64 to Int32
- Java: Type changes from Double to Integer
- Python: Type changes from float to int
- Ruby: Type changes from Float to Integer

### 2020-09-14_1.348.2

- Update `/identity/match`'s score description to explicitly mention that null values are returned if input is missing from either the financial institution or the API
- Update `/identity/match` sample response to include `is_business_name_detected`

### 2020-09-14_1.348.1

- Make the `warnings` field in `SignalEvaluateResponse` non-nullable

### 2020-09-14_1.348.0

- Add `STARTED` and `INTERNAL_ERROR` to bank income and employment `/credit/sessions/get` status

### 2020-09-14_1.347.1

- Change invalid format `datetime` to `date` on `initiated_date` field
- Update `SignalWarning` descriptions

### 2020-09-14_1.347.0

Fix npm publish

### 2020-09-14_1.346.0

- Releasing new `/credit/payroll_income/risk_signals/get` endpoint

### 2020-09-14_1.345.4

- Revert `sweep_amount` description

### 2020-09-14_1.345.3

- Update `sweep_amount` description

### 2020-09-14_1.345.2

- Internal changes

# 13.1.0

- Updating to OAS 2020-09-14_1.345.1

## OpenAPI Schema Changes

### 2020-09-14_1.345.1

- Update `/transactions/enrich` field `is_recurring` field to be optional.bool

### 2020-09-14_1.345.0

- Fix bug in which `environment` field was incorrectly missing from Assets webhooks.

### 2020-09-14_1.344.0

- Add recurrence and is_recurring fields to `/transactions/enrich`

### 2020-09-14_1.343.6

- Update incorrect required fields for `/watchlist_screening/entity/update`

### 2020-09-14_1.343.5

- Update `owners` description for `/credit/bank_income/get` and `/beta/credit/v1/bank_employment/get`

### 2020-09-14_1.343.4

- Make comment about `webhook` field in `/link/token/create` request more explicit

### 2020-09-14_1.343.3

- Make VOA in /credit/freddie_mac/reports/get optional

### 2020-09-14_1.343.2

- Update `warnings` description for `/credit/bank_income/get` and `/beta/credit/v1/bank_employment/get`

### 2020-09-14_1.343.1

- Updated Asset endpoint descriptions related to Verification of Employment

# 13.0.0

- Updating to OAS 2020-09-14_1.343.0

## Breaking changes in this version

- Renamed Identity Verification `UserName` objects to `IdentityVerificationRequestUserName` and `IdentityVerificationResponseUserName`

## OpenAPI Schema Changes

### 2020-09-14_1.343.0

- Add new `warnings` field to the response of `/signal/evaluate`

### 2020-09-14_1.342.0

- Add `report_type` to assets webhook docs
- Make `add_ons` public in assets docs for /asset_report/create
- Make `fast_report` public in assets docs for /asset_report/get

### 2020-09-14_1.341.0

- Add `risk_check` attribute to all Identity Verification responses

### 2020-09-14_1.340.1

- Update examples for `entity_id` in `/transactions/enrich`

### 2020-09-14_1.340.0

- Create `options` in `/link_delivery/create`
- Create `recipient` within `options` field
- Move `communication_methods` from top level to `recipient`
- Add `first_name` in `recipient`

### 2020-09-14_1.339.0

- Add `callback_type` to link delivery webhooks

### 2020-09-14_1.338.2

- Make `communication_methods` optional in `/link_delivery/create`

### 2020-09-14_1.338.1

- Remove beta description from `/transactions/enrich` endpoint docs

### 2020-09-14_1.338.0

- Add `transaction_id` to `/payment-initiation/#payment_status_update`
- Add `payment_id` and `wallet_id` to `/virtual-accounts/#wallet_transaction_status_update`

### 2020-09-14_1.337.4

- Modify documentation for credit categories in the `/asset_report/get` based on GTM feedback

### 2020-09-14_1.337.3

- Update description for the `address` field in `/payment_initiation/recipient/create`.

### 2020-09-14_1.337.2

- Add annually recurring frequency to `/transactions/recurring/get`

### 2020-09-14_1.337.1

- Make documentation for credit categories in the `/asset_report/get` endpoint public

### 2020-09-14_1.337.0

- Add bank employment results to `/credit/sessions/get`

### 2020-09-14_1.336.1

- Add `signal` to Products array.

### 2020-09-14_1.336.0

- Add options to `/credit/payroll_income/refresh` to allow item-level refresh

### 2020-09-14_1.335.2

- Updated `amount.value` description field with new minimum requirement for `/payment_initiation/payment/reverse` and `/wallet/transaction/execute`

### 2020-09-14_1.335.1

- Add 'employment' as an available product in the request to `/partner/customer/create`

### 2020-09-14_1.335.0

- [Breaking] Renamed Identity Verification UserName objects to IdentityVerificationRequestUserName and IdentityVerificationResponseUserName

# 12.5.0

- Updating to OAS 2020-09-14_1.334.0

## OpenAPI Schema Changes

### 2020-09-14_1.334.0

- Add "entity_id" field to /transactions/enrich

### 2020-09-14_1.333.0

- Add "add_ons" field to asset_report/create

### 2020-09-14_1.332.0

- [Breaking] Remove `/wallet/transaction/list` endpoint
  - [Note] Determined that `/wallet/transaction/list` is unused

### 2020-09-14_1.331.0

Add `LinkDeliveryCallbackWebhook`, `LinkUserDeliveryStatusWebhook` for Link Delivery.

### 2020-09-14_1.330.0

- [Breaking] Remove `options.wallet_id` field in `/payment_initiation/payment/create` and `/payment_initiation/consent/create` request.
  - [Note] Determined that this field is unused.

# 12.4.0

- Updating to OAS 2020-09-14_1.229.2

## OpenAPI Schema Changes

### 2020-09-14_1.229.2

- Undeprecated the `legal_name` field in the `/link/token/create` request.

### 2020-09-14_1.229.1

- Add `income_verification` as a supported product in the request for `/partner/customer/create`.

### 2020-09-14_1.229.0

- Add `network` field to `/transfer/intent/create` request.
- Updated `reference` minLength for `/wallet/transaction/execute` request and `/payment_initiation/payment/reverse` request.

### 2020-09-14_1.228.0

- Add `access_tokens` and `item_ids` to `/link_delivery/get` response

### 2020-09-14_1.227.0

- Add optional `persistent_account_id` field to account responses

### 2020-09-14_1.226.0

- Add `employment` fields to `/link/token/create`

### 2020-09-14_1.225.0

- Add `redacted_at` field in Identity Verification response and Documentary Verification Document component
- Update `original_front` field in Identity Verification Document Images to be nullable in redacted Identity Verification sessions

### 2020-09-14_1.224.0

- Add `earliest_deposit_date` and change `last_deposit_date` to `latest_deposit_date` for `/beta/credit/v1/bank_employment/get`

### 2020-09-14_1.223.0

- Add `redirect_uris` to `/partner/customer/create` request.

### 2020-09-14_1.222.0

- Add `wallet_id` field to `/wallet/transaction/get` and `/wallet/transaction/list` responses

### 2020-09-14_1.221.0

- Update `link_delivery/get` to remove `public_tokens` from the response

### 2020-09-14_1.220.0

- Update `link_delivery/create` to accept `communication_methods` and deprecate `delivery_method` and `delivery_destination`

### 2020-09-14_1.219.1

- Fix the `refund_id` example.
- Update address objects to reflect that in rare instances, `city` may be `null`.

### 2020-09-14_1.219.0

- Add partner webhook event type

### 2020-09-14_1.218.1

- Mark `phone_number_verified_time` and `email_address_verified_time` as deprecated, since it is no longer required to provide these fields to enable to enable the Returning User Experience.

### 2020-09-14_1.218.1

- Introduce `expected_settlement_date` field in the Transfer object

### 2020-09-14_1.218.0

- Add `/beta/credit/v1/bank_employment/get` endpoint

### 2020-09-14_1.217.0

- Add `updated` field to `/credit/audit_copy_token/update` response
- Add `SchemaVersion` to VOE and VOA schemas for `/credit/freddie_mac/reports/get`

### 2020-09-14_1.216.0

- Introduce `funding_account_id` field in the Transfer API
- Remove deprecated `origination_account_id` field from the Transfer documentation

### 2020-09-14_1.215.2

- Use more strict validation for `payment_id` and `recipient_id` fields in API

### 2020-09-14_1.215.1

- Use more strict validation for payment `consent_id` field in API

### 2020-09-14_1.215.0

- Add `status` to Wallet schema

# 12.3.0

- Updating to OAS 2020-09-14_1.214.0

## OpenAPI Schema Changes

### 2020-09-14_1.214.0

- Add `/credit/freddie_mac/reports/get` endpoint

### 2020-09-14_1.213.1

- Reflect that `days_requested` field in Bank Income Verification object in `/link/token/create` request is required when using Bank Income.
- Reflect that `is_update_mode` field in Bank Income Verification object in `/link/token/create` request defaults to `false`.
- Update description to reflect that Document Income object in `/link/token/create` request is not required, even when using Document Income.

### 2020-09-14_1.213.0

- Update `PartnerEndCustomerStatus` enum values.

### 2020-09-14_1.212.0

- Add `/credit/audit_copy_token/update` endpoint
- Add `report_type` to AssetReportCreateRequest

### 2020-09-14_1.211.1

- Fix `US_MBS` list code which was mistakenly documented as `US_MBC` for screening individuals with Monitor
- Document `TR_CMB` list code for screening individuals with Monitor
- Document `IZ_WBK` list code for screening individuals and entities with Monitor

### 2020-09-14_1.211.0

- Add `/partner/customer/oauth_institutions/get` endpoint.

### 2020-09-14_1.210.8

- Update example response for `/credit/bank_income/get`

### 2020-09-14_1.210.7

- Documentation updates for Investments APIs and Bank Transfer APIs.

### 2020-09-14_1.210.6

- Add validation on `originator_client_id` and `redirect_uri` for `/transfer/originator/create` and `transfer/originator/get` request

### 2020-09-14_1.210.5

- Add `company_name` to TransferOriginatorGetResponse

# 12.2.0

- Updating to OAS 2020-09-14_1.210.4

## OpenAPI Schema Changes

### 2020-09-14_1.210.4

- Add `recurring_transfer_id` to Transfer

### 2020-09-14_1.210.3

- Make `id_numbers` field hidden in `/user/create` request

### 2020-09-14_1.210.2

- Make `transfer_ids` required in RecurringTransfer

### 2020-09-14_1.210.1

- Change the `/transactions/enrich` `options.include_legacy_categories` field to `options.include_legacy_category`
- Make documentation for the `/transactions/enrich` `options.include_legacy_category` request field visible
- Make documentation for the `/transactions/enrich` `legacy_category` and `legacy_category_id` response fields visible
- Add `direction` to required fields for `ClientProvidedTransaction`

### 2020-09-14_1.210.0

- Add `/transfer/capabilities/get` endpoint to fetch RTP eligibility for a linked plaid item

### 2020-09-14_1.209.2

- Renamed the `NullableRecurringTransfer` type to `RecurringTransferNullable` type

### 2020-09-14_1.209.1

Add `nullable` property to `date_of_birth`, `phone_number_verified_time`, and `email_address_verified_time` fields within `LinkTokenCreateRequestUser` to resolve undesireable client library behavior in certain languages.

### 2020-09-14_1.209.0

- add `NullableRecurringTransfer` field
- replace `RecurringTransfer` with `NullableRecurringTransfer` for `TransferRecurringCreateResponse`
- and `Decision` in required fields for `TransferRecurringCreateResponse`
- add required fields for `TransferRecurringSchedule`

### 2020-09-14_1.208.0

- Add `total_amounts` field to `/credit/bank_income/get` response
- Deprecate `amount`, `iso_currency_code`, and `unofficial_currency_code` at top levels in `/credit/bank_income/get` response

### 2020-09-14_1.207.0

- Add `id_numbers` field to `/user/create` request

### 2020-09-14_1.206.11

- Add `RECURRING_NEW_TRANSFER` webhook event.
- Add `RECURRING_TRANSFER_SKIPPED` webhook event.
- Add `RECURRING_CANCELLED` webhook event.

### 2020-09-14_1.206.10

- make `idempotency_key` field for `/transfer/recurring/create` non-nullable

### 2020-09-14_1.206.9

- Add `description` field for `RecurringTransfer` object
- Make `TransferRecurringStatus` non-nullable

### 2020-09-14_1.206.8

- Make all mentions of relay tokens lowercase

### 2020-09-14_1.206.7

- Updated external URLs for Credit Relay endpoints, and marked them as beta in the summary

### 2020-09-14_1.206.6

- Add more enums values to `pay_rate` field in `/credit/payroll_income/get` response
- Add `pay_basis` field to `/credit/payroll_income/get`

### 2020-09-14_1.206.5

- Updated Credit Relay Token descriptions

### 2020-09-14_1.206.4

- Add `FUNDS_SWEEP` as a `type` enum for the `WalletTransaction` object

### 2020-09-14_1.206.3

- Make `test_clock_id` non-nullable in `test_clock`.

### 2020-09-14_1.206.2

- Update `CounterpartyType` to rename `delivery_marketplace` to `marketplace`
- Update `CounterpartyType` to add `payment_terminal`

### 2020-09-14_1.206.1

- Update the `transactions/enrich` transaction description example to match the request.

### 2020-09-14_1.206.0

- Add `/sandbox/transfer/test_clock/list` for recurring transfer
- rm `decision` and `decision_rationale` from `RecurringTransfer`
- add `decision` and `decision_rationale` in `TransferRecurringCreateResponse`
- rename `frozen_timestamp` to `virtual_time`
- not requiring `client_id` and `secret` for recurring transfer APIs

### 2020-09-14_1.205.9

- Use a nested `options` field for optional request params to `transactions/enrich`
- Make nullable fields required for `transactions/enrich`

### 2020-09-14_1.205.8

- Update supported payment scheme options for `/payment_initiation/payment/create`
  – Update description of `/payment_initiation/recipient/create` to mention non-Eurozone countries.
  – Update `/payment_initiation/payment/create` mentioning new currencies and non-Eurozone markets.
  – Removed `CHF` and `CZK` from the list of supported currencies.

### 2020-09-14_1.205.7

- Add website and logo_url to the `Counterparty` object for the Enrich product.
- Update descriptions for logo_url field in `Counterparty`, `TransactionCounterparty`, `Enrichments` and `Enhancements`.

### 2020-09-14_1.205.6

- Update field descriptions and response examples for `transactions/enrich`

### 2020-09-14_1.205.5

- Add support for optional request parameters in /transactions/enrich
- Add `location` field to `ClientProvidedTransaction` object
- Add `mcc` field to `ClientProvidedTransaction` object
- Add `date_posted` field to `ClientProvidedTransaction` object

### 2020-09-14_1.205.4

- Document partial refunds
- Update description for `/payment_initiation/payment/reverse` endpoint
- Update description for `/payment_initiation/payment/get` endpoint

# 12.1.0

- Updating to OAS 2020-09-14_1.205.3

## OpenAPI Schema Changes

### 2020-09-14_1.205.3

- Update description for `/signal/evaluate` endpoint

### 2020-09-14_1.205.2

- Update response examples, descriptions, and formatting for `/transactions/enrich` endpoint

### 2020-09-14_1.205.1

- Update descriptions for `CUSIP` and `ISIN` fields in the investments `Security` type to reflect CGS license requirements

### 2020-09-14_1.205.0

- Add `/transactions/enrich` endpoint, the EA version of `/beta/transactions/v1/enhance`.

### 2020-09-14_1.204.0

- Remove `/income/verification/refresh` endpoint

### 2020-09-14_1.203.0

- Add 7 brand new recurring transfer APIs
- Add `/transfer/recurring/create`
- Add `/transfer/recurring/list`
- Add `/transfer/recurring/get`
- Add `/transfer/recurring/cancel`
- Add `/sandbox/transfer/test_clock/create`
- Add `/sandbox/transfer/test_clock/advance`
- Add `/sandbox/transfer/test_clock/get`

### 2020-09-14_1.202.6

- IdentityMatchResponse `PhoneNumberMatchScore` and `EmailAddressMatchScore` use `score` instead of `scores`

### 2020-09-14_1.202.5

- Add `/partner/customer/remove` endpoint

### 2020-09-14_1.202.4

- Internal changes

### 2020-09-14_1.202.3

- New Transfer API routes for hosted onboarding of TPS end-customers

### 2020-09-14_1.202.0

- Add `refunds` field to `Transfer` object
- Add `refund_id` field to `TransferEvent` object
- Fix typo for `transfer/get` and `transfer/refund/get`

### 2020-09-14_1.201.0

- Add support for partial refunds
- Add `amount` field to `/payment_initiation/payment/reverse` request
- Add `amount_refunded` field to `/payment_initiation/payment/get` and `/payment_initiation/payment/list` responses

### 2020-09-14_1.200.0

- Add `risk_summary` and `page_number` to `/beta/credit/payroll_income/risk_signals/get`

### 2020-09-14_1.199.0

- Renamed `/wallet/transactions/list` into `/wallet/transaction/list` as endpoint

### 2020-09-14_1.198.8

- `/transfer/authorization/create` and `/transfer/create` may not return `account_id` in response.

### 2020-09-14_1.198.7

- Add `SYNC_UPDATES_AVAILABLE` support to `/sandbox/item/fire_webhook`

### 2020-09-14_1.198.6

- Make `ProductStatus` object nullable to reflect Sandbox-specific behavior.
- Clarify documentation for `SYNC_UPDATES_AVAILABLE` webhook.

### 2020-09-14_1.198.5

- Internal changes

### 2020-09-14_1.198.4

- Add `deleted_at` to `/payment_profile/get` response.

### 2020-09-14_1.198.3

- Change `start_date` to `start_time` for `/wallet/transaction/list` response.

### 2020-09-14_1.198.2

- Update list of available products for `/partner/customer/create`.

### 2020-09-14_1.198.1

- Add `institution_name` and `institution_id` fields to `/credit/payroll_income/get` response.

### 2020-09-14_1.198.0

- Add `options.start_date` and `options.end_date` to `/wallet/transaction/list` endpoint.
- Add `last_status_update` and `payment_id` field to `WalletTransaction`.
- Add `transaction_id` field to `PaymentInitiationPayment`

### 2020-09-14_1.197.6

- Add `originator_client_id` to Transfer API endpoints

### 2020-09-14_1.197.5

- Deprecate `origination_account_id` from `/transfer/authorization/create` endpoint.

### 2020-09-14_1.197.4

- Add `asset_under_management` field to `PartnerCustomerCreateRequest`.

# 12.0.0

- Updating to OAS 2020-09-14_1.197.3

## Breaking changes in this version

- Consolidate usages of `Error` into `PlaidError`
- (Identity Verification) Update `IdentityVerificationRequestUser.date_of_birth` to be required to match the existing behavior of the API.
- (Transfer) Rename `LOGIN_REQUIRED` from transfer authorizations `decision_rationale` to `ITEM_LOGIN_REQUIRED`
- (Transfer) Rename `TransferUserInRequest` to `TransferAuthorizationUserInRequest` for `/transfer/authorization/create`

## OpenAPI Schema Changes

### 2020-09-14_1.197.3

- Update supported `CountryCode`'s in `link/token/create` docs.

### 2020-09-14_1.197.2

- ach_class optional
- add rtp network option

### 2020-09-14_1.197.1

- Add newly supported languages for Link

### 2020-09-14_1.197.0

- Add `PAYMENT_PROFILE_LOGIN_REQUIRED` to transfer authorization `decision_rationale.code`.

### 2020-09-14_1.196.3

- Add `institution_name` field to `payroll_income_result` of `/credit/sessions/get`

### 2020-09-14_1.196.2

- Add requirements for `logo` in `PartnerCustomerCreateRequest`.

### 2020-09-14_1.196.2

- Deprecate webhook status `VERIFICATION_STATUS_PENDING_APPROVAL` in `income_verification` apis.

### 2020-09-14_1.196.1

- Add a note in the description of `/transfer/authorization/create`

### 2020-09-14_1.196.0

- Added endpoint `/sandbox/payment_profile/reset_login`

### 2020-09-14_1.195.0

- Consolidate usages of `Error` into `PlaidError`
- Add a `PlaidErrorType` enum

### 2020-09-14_1.194.2

- Fix typo for `income_verification` in `/sandbox/public_token/create` options

### 2020-09-14_1.194.1

- Update field descriptions in `/partner/customer/*` responses.
- Make `PartnerEndCustomerWithSecrets` extend `PartnerEndCustomer`.
- Fix documentation links in `/partner/customer/*` endpoints.

### 2020-09-14_1.194.0

- Add `/partner/customer/enable` endpoint

### 2020-09-14_1.193.0

- Rename `LOGIN_REQUIRED` from transfer authorizations `decision_rationale` to `ITEM_LOGIN_REQUIRED`

### 2020-09-14_1.192.3

- Add `/fdx/notifications` endpoint.

### 2020-09-14_1.192.2

- Add `USER_REPORTED_NO_INCOME` to CreditSessionBankIncomeStatus

### 2020-09-14_1.192.1

- Update description for `payment_profile_token` field

### 2020-09-14_1.192.0

- Add `income_verfication` field to `/sandbox/public_token/create`

### 2020-09-14_1.191.1

- Add `document_income_result` field to `credit/sessions/get`

### 2020-09-14_1.191.0

- Remove `payment_profile_id` from `/payment_profile/*`, `/transfer/authorization/create`, and `/transfer/create` endpoints and replace with `payment_profile_token`

### 2020-09-14_1.190.0

- Removed auditor_id from /credit/audit_copy/token/create

### 2020-09-14_1.189.0

- Add length boundary for the `client_user_id` field in `user/create`

### 2020-09-14_1.188.0

- Add `SchemaVersion` field to Freddie Mac Verification of Assets Schema

### 2020-09-14_1.187.0

- Add `non-custodial wallet` to account subtypes supported for investments
- Add `trade` investment transaction subtype as a subtype of `transfer` investment transaction type

### 2020-09-14_1.186.2

- Add `errors` field to `credit/sessions/get`

### 2020-09-14_1.186.1

- Add `payroll_income_result` field to `credit/sessions/get`

### 2020-09-14_1.186.0

- Update `IdentityVerificationRequestUser.date_of_birth` to be required to match the existing behavior of the API.

### 2020-09-14_1.185.0

- Add support for `USER_INPUT_TIMEOUT` as a value for `force_error` in the sandbox custom user schema.

### 2020-09-14_1.184.0

- Make `payment_id` not required in `/link/token/create` under the `payment_initiation` field.

### 2020-09-14_1.183.0

- Add `beacon_session_id` field in req of /transfer/authorization/create endpoint.

### 2020-09-14_1.182.0

- Add `/link/oauth/correlation_id/exchange` endpoint.

# 11.0.0

- Updating to OAS 2020-09-14_1.181.1

## Breaking changes in this version

- (Identity Verification and Monitor) Remove `Date` and `DateNullable` schema objects in `identity_verification` and `monitor` endpoints. Replace with `ISO8601Date` and `ISO8601DateNullable`
  instead.

## OpenAPI Schema Changes

### 2020-09-14_1.181.1

- Update `report_tokens` in `/credit/relay/create` endpoint request to be a list of strings instead a list of objects

### 2020-09-14_1.181.0

- Add `credit/sessions/get` endpoint

### 2020-09-14_1.180.0

- Remove `Date` and `DateNullable` types in identity_verification and monitor endpoints. Replace with `ISO8601Date` and `ISO8601DateNullable`
  instead.

### 2020-09-14_1.179.0

- Remove `idempotency_key` field from resp of /transfer/authorization/create endpoint.

### 2020-09-14_1.178.2

- Change `institution_price_as_of` field on the Holdings object to nullable

### 2020-09-14_1.178.1

- Add `AUTHORISING` wallet transaction status

### 2020-09-14_1.178.0

- Add `/partner/customer/get` endpoint.
- Add `status` to the response for `/partner/customer/create`.

### 2020-09-14_1.177.4

- Add `settled` as a valid event type for `/sandbox/transfer/simulate`

### 2020-09-14_1.177.3

- Replace `ASSET_TRANSACTION_DESCRIPTION` with `ASSET_TRANSACTION_DESCRIPTON` in Freddie Mac
  Asset Report

### 2020-09-14_1.177.2

- Add `ownership_type` to Asset Report account object, to reflect actual API behavior.
- Update and clarify docs, including update to reflect new Transfers cutoff times.

### 2020-09-14_1.177.1

- Add `settled` as a possible Transfer status and `swept_settled` as a possible Transfer sweep status
- Add `settled` and `swept_settled` as new Transfer event types
- Add `settled` field to Transfer sweep object
- Add `standard_return_window` and `unauthorized_return_window` fields to Transfer object

### 2020-09-14_1.177.0

- Add `options` and `days_to_included` to `AssetReportGetRequest`

### 2020-09-14_1.176.2

- Add `recipient_id` field examples to the `/wallet/create`, `/wallet/get`, and `/wallet/list` responses

### 2020-09-14_1.176.1

- Set `employment_report_token` field in the `/credit/employment/get` endpoint to be not required

### 2020-09-14_1.176.0

- Add `mask` to the `meta` field of overridden accounts in the sandbox custom user configuration object schema.

### 2020-09-14_1.175.0

- Remove `MiddleName` and add `VALIDATION_SOURCES` to Freddie Mac Asset Report

### 2020-09-14_1.174.1

- Add `adyen` as processor partner

### 2020-09-14_1.174.0

- Add `environment` as an attribute to all webhook payloads

### 2020-09-14_1.173.0

- Add `idempotency_key` field in req/resp of /transfer/authorization/create endpoint.

### 2020-09-14_1.172.1

- Removed `/asset_report/relay/` endpoints

### 2020-09-14_1.172.0

- Add payroll institution to /credit/income/precheck endpoint.

### 2020-09-14_1.171.0

- Add `recipient_id` to the `/wallet/create`, `/wallet/get`, and `/wallet/list` responses

### 2020-09-14_1.170.1

- Fix that `client_id` and `secret` were erroneously marked as `required` for the request bodies of some endpoints. (These fields can be sent in the header and thus are not required in bodies).

### 2020-09-14_1.170.0

- Add `with_guarantee` field in request of `/transfer/authorization/create`

### 2020-09-14_1.169.0

- Add `issuing_region` as a field in the extracted data to documentary verification documents `/identity_verification/create`, `/identity_verification/get`, `/identity_verification/list` and `/identity_verification/retry` responses.

### 2020-09-14_1.168.2

- Add `bacs`/`iban` recommendation for `/payment_initiation/recipient/create`

### 2020-09-14_1.168.1

- Update descriptions for `/payment_profile/create`, `/payment_profile/get` and `/payment_profile/remove`

### 2020-09-14_1.168.0

-- Add `counterparties` to `/beta/transactions/v1/enhance` response

### 2020-09-14_1.167.1

- Added `MICRODEPOSIT_ERROR` which was returned by the API but missing from the error type enum.
- Various fixes to typos and descriptions

### 2020-09-14_1.167.0

- Add authorization code `MIGRATED_ACCOUNT_ITEM` for Items created via `/transfer/migrate_account` endpoint

### 2020-09-14_1.166.0

- Add `updated_at` field to Payroll Item entries in `/credit/payroll_income/get`

### 2020-09-14_1.165.3

- removed LoanRoleType, ReportIdentifierType, and ReportDateTime fields from `/credit/asset_report/freddie_mac/get`

### 2020-09-14_1.165.2

- Remove deprecated reverse_swept enum value from documentation

### 2020-09-14_1.165.1

- Update example response for the `wallet/list` endpoint

### 2020-09-14_1.165.0

- Add details for `IdentityMatchResponse` for `/identity/match` endpoint

### 2020-09-14_1.164.10

- Update descriptions for `HOLDINGS: DEFAULT_UPDATE` and `INVESTMENT_TRANSACTIONS: DEFAULT_UPDATE` webhooks

### 2020-09-14_1.164.9

- Removed report_type from the request to `/credit/asset_report/freddie_mae/get`

### 2020-09-14_1.164.8

- Add documentation for credit categories in the `/asset_report/get` endpoint

### 2020-09-14_1.164.7

- Remove redundant parameters from the `/transfer/create` endpoint from docs and mark them as deprecated

### 2020-09-14_1.164.6

- Add the following new currencies for the `/payment_initiation` API route group: PLN, SEK, DKK, NOK, CHF, CZK

### 2020-09-14_1.164.5

- Update description for `/payment_initiation/payment/reverse` to indicate that this endpoint only works with virtual accounts
- Update description for `/wallet/transaction/execute` to indicate that settlement will take seconds to days

### 2020-09-14_1.164.4

- Remove verification fields from `/credit/payroll_income/get` and `/income/verification/paystubs/get`

### 2020-09-14_1.164.3

- Remove pull_id field from `/credit/payroll_income/get`

### 2020-09-14_1.164.2

- Update external documentation links for the `/wallet/` API route group
- Update `/payment_initiation/payment/reverse` description to cover which payments are eligible for refunds
- Update `/payment_initiation/payment/create` reference field description to indicate that references should be unique and will be adjusted automatically
- Update `PaymentInitiationPaymentStatus` description to indicate that payments may take seconds to days to settle depending on the payment rail used
- Update `WalletTransactionStatus` description to indicate that transactions may take seconds to days to settle depending on the payment rail used

### 2020-09-14_1.164.1

- Make `is_savings_or_money_market_account` field in `SignalEvaluateCoreAttributes` nullable

### 2020-09-14_1.164.0

- Add new endpoint `/credit/asset_report/freddie_mac`

### 2020-09-14_1.163.0

- Add `/link_delivery/create` endpoint
- Add `/link_delivery/get` endpoint

### 2020-09-14_1.162.2

- Fix minimum and maximum values in `/signal/evaluate` scores

### 2020-09-14_1.162.1

- Make holdings `institution_price_as_of` non-nullable

### 2020-09-14_1.162.0

- Add `WalletTransactionStatusUpdateWebhook` object
- Update `WalletTransactionStatus` to include an additional `SETTLED` enum
- Update `PaymentInitiationPaymentStatus` to include an additional `PAYMENT_STATUS_SETTLED` enum

# 10.9.0

- Updating to OAS 2020-09-14_1.161.5

## OpenAPI Schema Changes

### 2020-09-14_1.161.5

- Reverts the changes made in 2020-09-14_1.157.0

### 2020-09-14_1.161.4

- Update description for webhook `USER_PERMISSION_REVOKED`

### 2020-09-14_1.161.3

- Bug fix: Put quotes around the '529' account type to prevent generated client libraries from treating it as an integer.
- Add `RECURRING_TRANSACTIONS_UPDATE` to description of sandbox webhook testing endpoint

### 2020-09-14_1.161.2

- Change the Item schema to refer to `PlaidError` rather than `Error` to avoid namespace conflicts in client libraries.

### 2020-09-14_1.161.1

- Add required fields back to AssetReport schema

### 2020-09-14_1.161.0

- Remove `access_token` request parameter from `/beta/partner/v1/customers/create`

### 2020-09-14_1.160.0

- Add `user` fields to the `/link/token/create` `user` object.

### 2020-09-14_1.159.0

- Add `RECURRING_TRANSACTIONS_UPDATE` webhook specification
- Fix typo in `/sandbox/item/fire_webhook` description

### 2020-09-14_1.158.1

- Add x-plaid-validation for Credit Relay Tokens

### 2020-09-14_1.158.0

- Add `address` and `id_number` fields to the `/link/token/create` `user` object.

### 2020-09-14_1.157.0

- Update and add schemas referred by `AssetReportGetResponse`

### 2020-09-14_1.156.0

- Add `payment_profile_id` to `/transfer/authorization/create` and `/transfer/create`
- Make `access_token` and `account_id` optional in `/transfer/authorization/create` and `/transfer/create`

### 2020-09-14_1.155.0

- Add `payment_profile_id` as a field under `transfer` for `/link/token/create`

### 2020-09-14_1.154.0

- Create `/credit/bank_income/pdf/get` to allow customers to retrieve the bank income product as a PDF

### 2020-09-14_1.153.1

-- Add `personal_finance_category_icon_url` to `/beta/transactions/v1/enhance` response

### 2020-09-14_1.153.0

-- Add new endpoint `/beta/partner/v1/customers/create`

### 2020-09-14_1.152.0

- Add `form1099s` as part of the `credit/payroll_income/get` response.
- Add `Credit1099` object and corresponding subtypes.

### 2020-09-14_1.151.1

- Update required fields list for guaranteed ACH customers

### 2020-09-14_1.151.0

- Mark `verification` field under `paystubs` object in `/credit/payroll_income/get` as deprecated

### 2020-09-14_1.150.0

- Make `user_present` under `/transfer/authorization/create` nullable

### 2020-09-14_1.149.1

- Update fields description for guaranteed ACH customers

### 2020-09-14_1.149.0

- Add `gave_consent` as a field under `identity_verification` for `/link/token/create`
- Remove `identity_verification.consent`, which is deprecated, from documentation for `/link/token/create`

### 2020-09-14_1.148.0

- Add `user_present` a an optional field under `/transfer/authorization/create`, update fields description for guaranteed ACH customers

### 2020-09-14_1.147.1

- Remove deprecated `reversed` status from Transfer schema
- Remove deprecated `reverse_swept` status from Transfer Event schema

### 2020-09-14_1.147.0

- Add new endpoints `/credit/relay/get`, `/credit/relay/refresh` and `/credit/relay/remove`

# 10.8.0

- Updating to OAS 2020-09-14_1.146.0

## OpenAPI Schema Changes

### 2020-09-14_1.146.0

- make item_logins field not required

### 2020-09-14_1.145.0

- Make changes to IdentityMatchRequest to support options data

### 2020-09-14_1.144.0

- Remove unsupported error_code (`PRODUCTS_NOT_SUPPORTED`) for the `force_error` config in Sandbox

### 2020-09-14_1.143.0

- Make changes to support crypto in Investments product

### 2020-09-14_1.142.0

- Add new endpoints `/payment_profile/get` and `/payment_profile/remove`

### 2020-09-14_1.141.1

- Bug fix: add `identity_verification` to `Products` array

### 2020-09-14_1.141.0

- Add a new endpoint `/payment_profile/create`

### 2020-09-14_1.140.1

- Add `stated_income_sources` as a field under `income_verification` for `/link/token/create`

### 2020-09-14_1.140.0

- Add `bin` as a field under `institution_metadata` for `/link/token/create`

### 2020-09-14_1.139.0

- Add `international` IBAN numbers to `WalletNumbers` field in `/wallet/get` and `/wallet/list` responses.
- Wrap the `iban` field in the `WalletTransactionCounterpartyNumbers` under new field `international`.

### 2020-09-14_1.138.0

- Add new `identity/match` endpoint, and `IdentityMatchRequest` and `IdentityMatchResponse`

### 2020-09-14_1.137.1

- Update comment for the `recipient.name` field with recommendation to avoid long strings and special characters.

### 2020-09-14_1.137.0

- Reverts the changes made in 2020-09-14_1.135.0. ProductAccess and AccountProductAccess once again have all fields explicitly defined.

### 2020-09-14_1.136.0

- Add `products` in `asset_report/create` endpoint.

### 2020-09-14_1.135.0

- Convert ProductAccess and AccountProductAccess to optional.Map

### 2020-09-14_1.134.0

- Rename `merchant_website` and `merchant_logo_url` in `/beta/transactions/v1/enhance` to `website` and `logo_url`

### 2020-09-14_1.133.0

- Update `/credit/payroll_income/get` response to have a `pull_id` instead of an `income_report_token` and add `pull_id` to `/credit/employment/get` response

### 2020-09-14_1.132.1

- Made several fields nullable for `/signal/evaluate`

### 2020-09-14_1.132.0

- Add `/credit/audit_copy_token/remove` to invalidate Audit Copy tokens

# 10.7.0

- Updating to OAS 2020-09-14_1.131.3

## OpenAPI Schema Changes

### 2020-09-14_1.131.3

- Update external URL for `/transfer/migrate_account` endpoint

### 2020-09-14_1.131.2

- Add `TRANSFER_LIMIT_REACHED` to enum `TransferAuthorizationDecisionRationaleCode`

### 2020-09-14_1.131.1

- Update `/payment_initiation/consent/*` external docs URLs

### 2020-09-14_1.131.0

- Add `iban` to `counterparty`'s `numbers` field in `/wallet/transaction/execute`

### 2020-09-14_1.130.0

- Update description of `/user/create` to make it more clear what would happen when a client calls the user creation endpoint with the same client_user_id multiple times.

### 2020-09-14_1.129.0

- Add `signal_description` for each risk signal in `/beta/credit/payroll_income/risk_signals/get`
- Change `DocumentRiskSignalInstitutionMetadata` to be nullable

### 2020-09-14_1.128.6

- Fix category rules formatting

### 2020-09-14_1.128.5

- Change description in `UserCustomPassword` to reflect that only top level fields are optional not all fields

### 2020-09-14_1.128.4

- Move Category Rules description to `include_personal_finance_category` flag

# 10.6.0

- Updating to OAS 2020-09-14_1.128.4

## OpenAPI Schema Changes

### 2020-09-14_1.128.4

- Add `identity_verification` as a new optional parameter for `/link/token/create`

### 2020-09-14_1.128.3

- Add category rules beta to `personal_finance_category` field description
  in `/transactions/get`

### 2020-09-14_1.128.2

- Update description of `/investments/transactions/get` endpoint
- Update description of `cost_basis` field

### 2020-09-14_1.128.1

- Add `merchant_website` and `merchant_logo_url` to `/beta/transactions/v1/enhance` response

### 2020-09-14_1.128.0

- Add `auth_type_select_enabled`, `automated_microdeposits_enabled`, `instant_match_enabled`, and `same_day_microdeposits_enabled` to `/link/token/create`
- Marked `flow_type` parameter as deprecated

### 2020-09-14_1.127.0

- Add `consent_id` filter to `/payment_initiation/payment/list`
- Add `consent_id` to `/link/token/create`

### 2020-09-14_1.126.0

- Added `/credit/relay/create` endpoint

### 2020-09-14_1.125.0

- Add `accounts` object to `/credit/payroll_income/get` response

### 2020-09-14_1.124.0

- Added `include_fast_report` in `asset_report/create` endpoint. Added `fast_report` in `asset_report/get` endpoint

### 2020-09-14_1.123.1

- Removed `reversed` and `reverse_swept` from possible event_type values in TransferEventListRequest docs

### 2020-09-14_1.123.0

- Change `tokens` to `report_tokens` in `/credit/audit_copy_token/create` request

### 2020-09-14_1.122.0

- Add `request_id` to all Identity Verification and Monitor responses

### 2020-09-14_1.121.2

- Added sample user_id to INCOME_VERIFICATION webhook

### 2020-09-14_1.121.1

- Pre-release API refinements to Monitor and Flow endpoints

# 10.5.0

- Updating to OAS 2020-09-14_1.121.0

## OpenAPI Schema Changes

### 2020-09-14_1.121.0

- Add TimestampNullable type

### 2020-09-14_1.120.0

- Removed `Uploaded`, `Created` and `APPROVAL_STATUS_APPROVED` enum strings from `PayrollItemStatus` field.

### 2020-09-14_1.119.0

- Add `returned` to TransferStatus enum
- Add `return_swept` to TransferSweepStatus enum
- Add `returned` and `return_swept` to TransferEventType enum

### 2020-09-14_1.118.0

- Added `employee_type` and `last_paystub_date` to `/credit/employment/get` response

### 2020-09-14_1.117.1

- Make `/payment_initiation/consent/create` API more strict

### 2020-09-14_1.117.0

- Add `/credit/audit_copy_token/create` endpoint

### 2020-09-14_1.116.0

- Add `/wallet/list` endpoint

# 10.4.0

- Updating to OAS 2020-09-14_1.115.2

## OpenAPI Schema Changes

### 2020-09-14_1.115.2

- Update description fields to fix formatting errors
- Reflect that `error.suggested_action` is `nullable`

### 2020-09-14_1.115.1

- Update OpenAPI spec

### 2020-09-14_1.115.0

- Added `income_report_token` to `/credit/payroll_income/get` response

### 2020-09-14_1.114.2

- Add `/wallet/create` endpoint

### 2020-09-14_1.114.1

- Add beta `additional_consented_products` field to `/link/token/create`

### 2020-09-14_1.113.1

- Updated `/transactions/recurring/get` description

### 2020-09-14_1.113.0

- Add webhooks for new Monitor and Identity Verification products

### 2020-09-14_1.112.0

- Add endpoints for new Monitor and Identity Verification products

### 2020-09-14_1.111.15

- Remove `emi_recipient_id` from Payment Initiation Recipient

### 2020-09-14_1.111.14

- Add optional `iban` and `bacs` fields to `options` in the `/payment_initiation/consent/create` request

### 2020-09-14_1.111.13

- Updated `/transactions/sync` description

### 2020-09-14_1.111.12

- Add more accurate enum documentations to `/transactions/recurring/get` API doc

### 2020-09-14_1.111.11

- Additional documentation for `/transactions/sync`

### 2020-09-14_1.111.9

- Remove deprecated field `createdAt` from `/application/get` response

### 2020-09-14_1.111.8

- Add field validation to `BankTransferDirection`

### 2020-09-14_1.111.7

- Remove deprecated field `createdAt` from `/application/get` response

### 2020-09-14_1.111.6

- Add external doc link to `transactions/recurring/get`

### 2020-09-14_1.111.5

- Updating the API doc for Recurring Transactions

### 2020-09-14_1.111.4

- Add `DisplayName` in `/application/get` response

### 2020-09-14_1.111.3

- Updated sample responses for all Transfer endpoints

### 2020-09-14_1.111.2

- Changing `beta/transactions/rules/` routes to `beta/transactions/rules/v1`

### 2020-09-14_1.111.1

- Fixing `InsitututionMetadata` typo to `InstitutionMetadata` in private `/beta/credit/payroll_income/risk_signals/get`endpoint response

### 2020-09-14_1.111.0

- Added `require_guarantee`, `guarantee_decision`, and `guarantee_decision_rationale` to `/transfer/intent` in order to support Guarantee when using Transfer UI.

### 2020-09-14_1.110.2

- Add additional supported `type` enums in `WalletTransaction`.

### 2020-09-14_1.110.1

- Add Additional History billing information for /asset_report/create.

### 2020-09-14_1.110.0

- Add `user_id` to income verification webhook payload

### 2020-09-14_1.109.1

- Make `consent_id` field nullable in `PaymentInitiationPayment`.

### 2020-09-14_1.109.0

- Replace `initiated_refunds` with `refund_ids` in the `/payment_initiation/payment/get` and `/payment_initiation/payment/list` responses

### 2020-09-14_1.108.0

- Added `/beta/credit/payroll_income/risk_signals/get` endpoint (currently private)

### 2020-09-14_1.107.4

- Remove unsupported ACH classes from `bank_transfer/` and `transfer/` endpoints.

### 2020-09-14_1.107.3

- Add `enable_multiple_items` parameter for bank income.

### 2020-09-14_1.107.2

- Fix typo in `institution_name` parameter for credit endpoints.

### 2020-09-14_1.107.0

- Added `reference` and `idempotency_key` fields to the `payment_initiation/payment/reverse` request.

### 2020-09-14_1.106.0

- Added `is_update_mode` to `income_verification` in the `/link/token/create` body

### 2020-09-14_1.105.2

- Consolidate item schemas

### 2020-09-14_1.105.1

- Removed `client_id` and `secret` as required fields from `/transfer/intent/{get,create}` to match actual API behavior.

### 2020-09-14_1.105.0

- Add `/credit/payroll_income/refresh` endpoint

### 2020-09-14_1.104.0

- Added `/signal/prepare`

### 2020-09-14_1.102.0

- Added `/watchlist_screening/individual/list` (currently private)
- Added `/watchlist_screening/individual/create` (currently private)
- Added `/watchlist_screening/individual/get` (currently private)
- Added `/watchlist_screening/individual/update` (currently private)
- Added `/watchlist_screening/individual/history/list` (currently private)
- Added `/watchlist_screening/individual/review/list` (currently private)
- Added `/watchlist_screening/individual/review/create` (currently private)
- Added `/watchlist_screening/individual/hit/list` (currently private)
- Added `/watchlist_screening/entity/list` (currently private)
- Added `/watchlist_screening/entity/create` (currently private)
- Added `/watchlist_screening/entity/get` (currently private)
- Added `/watchlist_screening/entity/update` (currently private)
- Added `/watchlist_screening/entity/history/list` (currently private)
- Added `/watchlist_screening/entity/hit/list` (currently private)
- Added `/watchlist_screening/entity/review/list` (currently private)
- Added `/watchlist_screening/entity/review/create` (currently private)
- Added `/watchlist_screening/individual/program/list` (currently private)
- Added `/watchlist_screening/individual/program/get` (currently private)
- Added `/watchlist_screening/entity/program/list` (currently private)
- Added `/watchlist_screening/entity/program/get` (currently private)
- Added `/dashboard_user/list` (currently private)
- Added `/dashboard_user/get` (currently private)
- Added `/identity_verification/list` (currently private)
- Added `/identity_verification/get` (currently private)
- Added `/identity_verification/retry` (currently private)
- Modified `/identity_verification/create` (currently private)

### 2020-09-14_1.101.0

- Add endpoint for `/credit/bank_income/refresh`

### 2020-09-14_1.100.0

- Add `include_original_description`, `include_personal_finance_category` options to `/transactions/sync` request.

### 2020-09-14_1.99.0

- API changes for /credit/employment/get

### 2020-09-14_1.98.1

- Add `gusto` as processor partner

### 2020-09-14_1.98.0

- Add `user_token` as a request parameter for `/sandbox/public_token/create`

### 2020-09-14_1.97.1

- Remove `auth`, `transactions_updates`, `investments_updates`, and `identity` as required fields from Item status to match actual API behavior.

# 10.3.0

- Updating to OAS 2020-09-14_1.97.0

## OpenAPI Schema Changes

### 2020-09-14_1.97.0

- [Beta] Rename some `Credit` refs that were preventing client library generation from completing successfully

### 2020-09-14_1.96.0

- remove unused `payroll_income_id` from `/credit/payroll_income/get` field
- add status object to items in `/credit/payroll_income/get` response body

### 2020-09-14_1.95.1

- Add `TransferEventsUpdateWebhook` schema

### 2020-09-14_1.95.0

- Add `institution_data` parameter to `/link/token/create`

### 2020-09-14_1.94.2

- Tidy up YAML

### 2020-09-14_1.94.1

- Add `highnote` processor to `/processor/token/create`

# 10.2.0

- Updating to OAS 2020-09-14_1.94.0

## OpenAPI Schema Changes

### 2020-09-14_1.94.0

- Add `use_case`, `company_legal_name`, `city`, `region`, `country_code`, `postal_code` as a required response field of `Application`

### 2020-09-14_1.93.2

- Remove `income_verification_id` from income webhook example
- Fix incorrect URL for `/user/create` endpoint

### 2020-09-14_1.93.1

- Remove deprecated `income_verification_id` from income webhooks
- Standardize income webhook casing

### 2020-09-14_1.93.0

- Add several new fields to `/signal/evaluate` response
-

### 2020-09-14_1.92.4

- Add `/sandbox/transfer/fire_webhook` endpoint

### 2020-09-14_1.91.4

- Mark certain Income endpoints as deprecated in favor of the new `/credit/*` endpoints.

### 2020-09-14_1.91.3

- Add `checkout` processor to `/processor/token/create`

### 2020-09-14_1.91.2

- Add `webhook_type` parameter to `/sandbox/item/fire_webhook`
- Support for investments transactions, investments holdings and liabilities `DEFAULT_UPDATE` webhooks

### 2020-09-14_1.90.2

- Add new warning type to `/credit/bank_income/get` response

### 2020-09-14_1.90.1

- Add `marqeta` and `solid` as Auth processor partners
- Fix schema of `cause` parameter for Asset Reports
- Fix some invalid examples

### 2020-09-14_1.90.0

- Add `/credit/employment/get` endpoint
- Add optional `access_tokens` array to `/credit/payroll_income/precheck` request

### 2020-09-14_1.89.3

- Update description of `/sandbox/item/fire_webhook`

### 2020-09-14_1.89.2

- Update description of `accounts/get`

### 2020-09-14_1.89.1

- Added `AUTH_DATA_UPDATE` webhook code as valid input to `/sandbox/item/fire_webhook`
- Update description for `/sandbox/item/fire_webhook`

### 2020-09-14_1.89.0

- Add `/transfer/migrate_account` endpoint

### 2020-09-14_1.88.2

- Fix operationId for `/credit/payroll_income/precheck`

### 2020-09-14_1.88.1

- Remove deprecated fields from `/item/application/list`

### 2020-09-14_1.88.0

- Add `wire_routing_number` parameter to `/bank_transfer/migrate_account`

### 2020-09-14_1.87.1

- Specify minimum length of 1 for `description` on `TransferIntentCreateRequest`

### 2020-09-14_1.87.0

- Add `consent_id` support in the Institutions Search request

### 2020-09-14_1.86.1

- Add `apex_clearing` as a processor partner

### 2020-09-14_1.86.0

- Introduce Credit Payroll Income APIs
- Introduce Credit Precheck API

### 2020-09-14_1.85.1

- Add `/identity_verification/create` endpoint, kept private for now

### 2020-09-14_1.85.0

- Add `status` field to `ConnectedApplication`

# 10.1.0

- Updating to OAS 2020-09-14_1.84.5

## OpenAPI Schema Changes

### 2020-09-14_1.84.5

- Added missing `asset_report_id` field to `/asset_report/relay/refresh`

### 2020-09-14_1.84.4

- Change summary description and url for `/credit/bank_income/get`

### 2020-09-14_1.84.3

- Slight wording change for `/credit/bank_income/get` response fields

### 2020-09-14_1.84.3

- Move `user_token` to top level of `link/token/create` request

### 2020-09-14_1.84.2

- Correct typo in enum value for Investment subtypes (`person` -> `pension`)

### 2020-09-14_1.84.1

- Fix schema to properly handle personal finance categories in `/transactions/get`

### 2020-09-14_1.84.0

- Add `user_token` parameter to `link/token/create`

### 2020-09-14_1.83.1

- Add new fields to `/credit/bank_income/get` response

### 2020-09-14_1.83.0

- Remove `permitted` decision for `/transfer/authorization/create`

### 2020-09-14_1.82.0

- Add beta field `consented_products` to `/item/get/` endpoint response

### 2020-09-14_1.82.0

- Revamp LinkTokenCreate.IncomeVerificationOptions for GA

### 2020-09-14_1.81.0

- Add `/transaction/rules/create`, `/transaction/rules/list` and `/transaction/rules/remove` endpoints

### 2020-09-14_1.80.0

- Added `/user/create` endpoint

# 10.0.0

- Updating to OAS 2020-09-14_1.79.0

## Breaking changes in this version

- Many enum fields have been de-anonymized and renamed, new names can be found in the `2020-09-14_1.64.15` change message
- Refactor account subtype enums for greater specificity. This has no changes to the API but is a major semver change for Python, Node, Go, and Java client library interfaces to the AccountSubtype object within account filtering contexts in `/link/token/create`. The `AccountSubtype` namespace in this context is now prefixed with the AccountType. (Example for Node: Old: `AccountSubtype.checking` New: `DepositoryAccountSubtype.checking`)

## OpenAPI Schema Changes

### 2020-09-14_1.79.0

- Update to include all changes up to `2020-09-14_1.77.4` (Undo revert from `1.78.x` updates)

### 2020-09-14_1.77.4

- Remove the word "Asset" before "Relay" in every asset report relay related responses and request objects

### 2020-09-14_1.77.3

- Add "AssetReport" at the beginning of relay related responses and request objects to match the same pattern as other assets related objects

### 2020-09-14_1.77.2

- Add `ProductAccess` fields for upcoming partner

# 9.12.0

- Updating to OAS 2020-09-14_1.78.2
- Node library 9.11.0 was erroneously released as a `minor` version; 9.11.0 changes will be re-released as a `major` version shortly.

# 9.11.0

- Updating to OAS 2020-09-14_1.77.1

## OpenAPI Schema Changes

### 2020-09-14_1.77.1

- Fix extraneous field in enum that caused issue in code generation
- Added `asset_report_id` to the example for `/asset_report/relay/refresh`

### 2020-09-14_1.77.0

- Explicitly set `format: double` for non-integer numbers so generated fields prefer float64

### 2020-09-14_1.76.0

- Add three new endpoints for Assets: `/asset_report/relay/create`, `/asset_report/relay/get`, and `/asset_report/relay/rmeove`

### 2020-09-14_1.75.0

- Added `/asset_report/relay/refresh` endpoint

### 2020-09-14_1.74.0

- Add `recurring_transactions` to list of products

### 2020-09-14_1.73.0

- Add new endpoint for `/credit/bank_income/get`

### 2020-09-14_1.72.0

- Updated documentation URLs for all product endpoints. They can now be found
  at `/docs/api/products/<product-name>/#endpoint` instead of `/docs/api/products/#endpoint`

### 2020-09-14_1.71.0

- internal changes

### 2020-09-14_1.70.0

- Remove deprecated `income_verification_id` from `/sandbox/income/fire_webhook`

### 2020-09-14_1.69.1

- Reorder processors enum

### 2020-09-14_1.69.0

- Added `/beta/transactions/v1/enhance` endpoint

### 2020-09-14_1.68.1

- Added `status` object to sample responses for `/institutions/get` and `institutions/search` endpoints

### 2020-09-14_1.68.0

- Mark `include_personal_finance_category_beta` property as deprecated.
- Add new argument `include_personal_finance_category` to TransactionsGetRequestOptions.
- Update docs for `/transactions/get` request and response, referencing personal_finance_category taxonomy csv file.

### 2020-09-14_1.67.1

- internal changes

### 2020-09-14_1.67.0

- Removed unused `/income/verification/summary/get` endpoint

### 2020-09-14_1.66.0

- Added Payment Consent endpoints

### 2020-09-14_1.65.0

- Removed unused `/income/verification/paystub/get` endpoint

### 2020-09-14_1.64.15

- De-anonymized enums:
  - `PaymentInitiationPaymentReverseResponse.properties.status` => `PaymentInitiationRefundStatus`
  - `PaymentInitiationPaymentCreateResponse.properties.status` => `PaymentInitiationPaymentCreateStatus`
  - `PaymentInitiationRefund.properties.status` => `PaymentInitiationRefundStatus`
  - `PaymentAmount.properties.currency` => `PaymentAmountCurrency`
  - `InvestmentTransaction.properties.type` => `InvestmentTransactionType`
  - `InvestmentTransaction.properties.subtype` => `InvestmentTransactionSubtype`
  - `TransferAuthorizationDecisionRationale.properties.code` => `TransferAuthorizationDecisionRationaleCode`
  - `TransferAuthorizationGuaranteeDecisionRationale.properties.code` => `TransferAuthorizationGuaranteeDecisionRationaleCode`
  - `TransferAuthorization.properties.decision` => `TransferAuthorizationDecision`
  - `TransferEventListRequest.properties.transfer_type` => `TransferEventListTransferType`
  - `BankTransferEventListRequest.properties.bank_transfer_type` => `BankTransferEventListBankTransferType`
  - `BankTransferEventListRequest.properties.direction` => `BankTransferEventListDirection`
  - `TransferIntentCreate.properties.status` => `TransferIntentStatus`
  - `TransferIntentGet.properties.status` => `TransferIntentStatus`
  - `TransferIntentGet.properties.authorization_decision` => `TransferIntentAuthorizationDecision`
- `IncomeVerificationPrecheckMilitaryInfo.properties.branch` is now a string field (previously enum)

### 2020-09-14_1.64.15

- Made `last_statement_balance` and `minimum_payment_amount` `nullable` for credit card liabilities schema to reflect existing API behavior.

### 2020-09-14_1.64.14

- Made `last_payment_amount` and `last_statement_issue_date` `nullable` for credit card liabilities schema to reflect existing API behavior.
- Fix transfers examples to reflect more consistent usage of `region` field.

# 9.10.1

- Updating to OAS 2020-09-14_1.64.13

## Breaking changes in this version

- Refactor account subtype enums for greater specificity. This has no changes to the API but is a major semver change for Python, Node, Go, and Java client library interfaces to the AccountSubtype object within account filtering contexts in `/link/token/create`. The `AccountSubtype` namespace in this context is now prefixed with the AccountType. (Example for Node: Old: `AccountSubtype.checking` New: `DepositoryAccountSubtype.checking`)

## OpenAPI Schema Changes

### 2020-09-14_1.64.13

- Deprecate `idempotency_key` parameter in transfer/create

### 2020-09-14_1.64.12

- Removed the unused `required_product_access` and `optional_product_access` parameters from `RequestedScopes`

### 2020-09-14_1.64.11

- Fix some examples that were not consistent with their schemas
- Add `adjustments` as an investments transaction type to make OpenAPI file consistent with values returned by the API
- Clarify description field for `marital_status` to reflect possible values

### 2020-09-14_1.64.10

- Updated the external docs URL for Bank Transfers sandbox endpoints

### 2020-09-14_1.64.9

- De-anonymized the object filters under `LinkTokenCreateRequestAccountSubtypes`, as anonymous objects aren't compatible with the generated CLibs.
- De-anonymized some misc. objects
  - `PaymentInitiationMetadata/properties/maximum_payment_amount`
  - `PaystubOverride/properties/employer`
  - `PaystubOverride/properties/employee`
  - `PaystubOverride/properties/employee/properties/address`
  - `LiabilitiesDefaultUpdateWebhook/properties/account_ids_with_updated_liabilities`

### 2020-09-14_1.64.8

- Updated the description of the historical_balances array

### 2020-09-14_1.64.7

- Add new possible enums for income verification earnings breakdown canonical description

### 2020-09-14_1.64.6

- Hid a few product enum values that are deprecated or no longer valid for certain request fields. This affects the documentation only.

### 2020-09-14_1.64.5

- Make guarantee fields required in Transfer endpoints

### 2020-09-14_1.64.4

- Updated description for `failure_reason` field in Transfer endpoints

### 2020-09-14_1.64.3

- Make `repayment_id` required in `/transfer/repayment/return/list` endpoint

### 2020-09-14_1.64.2

- Update description for legal name field in `BankTransferUser`

### 2020-09-14_1.64.1

- Update descriptions for `/transfer/repayment/list` and `/transfer/repayment/return/list` endpoints

### 2020-09-14_1.64.0

- Remove `scheme_automatic_downgrade` from `/payment_initiation/payment/create`

### 2020-09-14_1.63.1

- Update description for `/sandbox/transfer/sweep/simulate` endpoint

### 2020-09-14_1.63.0

- Refactor account subtype enums for greater specificity. This has no changes to the API but is a major semver change for Python, Node, Go, and Java client library interfaces to the AccountSubtype object within account filtering contexts in `/link/token/create`. The `AccountSubtype` namespace in this context is now prefixed with the AccountType. (Example for Node: Old: `AccountSubtype.checking` New: `DepositoryAccountSubtype.checking`)

### 2020-09-14_1.62.7

- Update description for `datetime` and `authorized_datetime` fields in Transactions endpoints

### 2020-09-14_1.62.6

- Make `sweep_id` / `sweep_amount` fields on Transfer Event nullable

### 2020-09-14_1.62.6

- Set `institution_status` to be nullable in `InstitutionsGetResponse`

### 2020-09-14_1.62.5

- Update external docs URLs for Transfer and Bank Transfer endpoints
- Update description for `ach_return_code` field in Transfer endpoints

### 2020-09-14_1.62.4

- Add `join_date` to `/application/get` and `/item/application/list`
- Remove `created_at` from `/application/get`

### 2020-09-14_1.62.3

- Updated various description fields for Income

### 2020-09-14_1.62.2

- Add `employment` as an available product in Product array.

### 2020-09-14_1.62.1

- Add `minItems` and `minLength` validation to various fields in `/institution/*` request schemas

### 2020-09-14_1.62.0

- Add guarantee_decision and guarantee_decision rationale fields to the transfer API
- Add repayment-related resources to the transfer API

### 2020-09-14_1.61.7

- Remove `receiver_pending` and `receiver_posted` from bank transfer event types.
- Remove `BankTransferReceiverDetails` from bank transfer event types.

### 2020-09-14_1.61.6

- Update description formatting for `sweep` and `amount` fields for sweep endpoints

### 2020-09-14_1.61.5

- Added `NEW_ACCOUNTS_AVAILABLE` webhook code as valid input to `/sandbox/item/fire_webhook`
- Update description for `/sandbox/item/fire_webhook`

### 2020-09-14_1.61.4

- Set the `minimum` for the `count` and `offset` fields in `InstitutionsGetRequest`
- Set `products`, `routing_numbers`, and `oauth` fields to be nullable in `InstitutionsGetRequestOptions`
- Set `products` to be nullable in `InstitutionsSearchRequest`
- Set `oauth`, `include_auth_metadata`, and `include_payment_initiation_metadata` fields to be nullable in `InstitutionsSearchRequestOptions`
- Set `payment_id` field to be nullable in `InstitutionsSearchPaymentInitiationOptions`

### 2020-09-14_1.61.3

- Adds `DOCUMENT_TYPE_NONE` enum value for document metadata

### 2020-09-14_1.61.2

- Relax length restrictions on the `currency` field in the `Pay` schema

### 2020-09-14_1.61.1

- Use new payment statuses in `PaymentStatusUpdateWebhook`

# 9.10.0

- Updating to OAS 2020-09-14_1.61.0

# 9.9.0

- Updating to OAS 2020-09-14_1.58.1

# 9.8.0

- Updating to OAS 2020-09-14_1.54.2

# 9.7.0

- Updating to OAS 2020-09-14_1.46.1

# 9.6.0

- Updating to OAS 2020-09-14_1.44.0

# 9.5.0

- Updating to OAS 2020-09-14_1.40.3

# 9.4.0

- Updating to OAS 2020-09-14_1.36.1

# 9.3.0

- Updating to OAS 2020-09-14_1.33.0.
- Bumped `axios` from `0.21.1` to `0.21.4` due to a vulnerability.

# 9.2.0

Updating to OAS 2020-09-14_1.31.1.

# 9.1.0

Updating to OAS 2020-09-14_1.26.1.

# 9.0.0

The official release of the `plaid-node` generated library. Refer to the beta migration guide for tips on migrating from older version of the libraries.

This particular version is pinned to OpenAPI version `2020-09-14_1.20.6`.

# 9.0.0-beta.15

- Added `options` field for the /deposit_switch/create endpoint.
- Type fixes, see full changelog [here](https://github.com/plaid/plaid-openapi/blob/master/CHANGELOG.md#2020-09-14_11912).

# 9.0.0-beta.14

Type fixes from `OpenAPI version 2020-09-14_1.16.2`, see full changelog [here](https://github.com/plaid/plaid-openapi/blob/master/CHANGELOG.md).

# 9.0.0-beta.13

Fix publish regression.

# 9.0.0-beta.12

Type fixes, see full changelog [here](https://github.com/plaid/plaid-openapi/blob/master/CHANGELOG.md).

# 9.0.0-beta.11

This version represents a transition in how we maintain our external client libraries. We are now using an [API spec](https://github.com/plaid/plaid-openapi) written in `OpenAPI 3.0.0` and running our definition file through [OpenAPITool's `typescript-axios` generator](https://github.com/OpenAPITools/openapi-generator). All tests have been rewritten in Typescript. See the [migration guide](https://github.com/plaid/plaid-node#migration-guide) for instructions on migrating to this version.

# 8.5.2

- Added additional EMI (E-Money Institution) support `options` to `/payment_initiation/payment/create`
- Updated `/payment_initiation/payment/get`, `/payment_initiation/recipient/get`, and `/payment_initiation/recipient/list` to return additional EMI related fields

# 8.5.1

- Upgrade package versions

# 8.5.0

- Add support for `options` to `/payment_initiation/payment/create`

# 8.4.0

- Added support for `min_last_updated_datetime` in the `/balance/get` request and
  `last_updated_datetime` in the `/balance/get` response.

# 8.3.0

- Added support for `/income/verification/paystubs/get`.

# 8.2.1

- Added support for `/income/verfication/create`.

# 8.2.0

- Added support for `/deposit_switch/alt/create` endpoint
- Added support for providing a `deposit_switch_id` to the `/link/token/create` endpoint
- Upgrade package versions

# 8.1.4

- Corrected the type description for `createPaymentRecipient`. [#396](https://github.com/plaid/plaid-node/pull/396)
- Added support for endpoints `/income/verification/paystub/get` and `/income/verification/summary/get` via `getPaystub` and `getSummary` respectively. [#400](https://github.com/plaid/plaid-node/pull/400)

# 8.1.3

Security patch

# 8.1.2

- Corrected typings for `ClientOptions` and `ClientConfigs`. `ClientOptions` now extends `AxiosRequestConfig` instead of `ClientConfigs`. Request configuration now is typed to underlying implementation. [#384](https://github.com/plaid/plaid-node/issues/384)

# 8.1.0

- The legacy `/item/public_token/create` endpoint is added back. This endpoint should only be used if you
  have your public_key enabled and are not yet migrated to link_tokens. It is marked deprecated.
- The legacy `/payment_initiation/payment/token/create` endpoint is added back. This endpoint should
  only be used if you have your public_key enabled and are not yet migrated to link_tokens. It is
  marked deprecated.

# 8.0.0

BREAKING CHANGES:

- The library has been pinned to the '2020-09-14' API release. Visit the [docs](https://plaid.com/docs/api/versioning/) to see what changed.
- the `/item/public_token/create` endpoint has been disabled in favor of the /link/token/create
  endpoint
- The `/item/add_token/create endpoint` has been disabled in favor of the /link/token/create
- The `/payment_initiation/payment/token/create` endpoint has been disabled in favor of the /link/token/create
  endpoint
- The `/item/remove` endpoint will no longer return a `removed` boolean.
- The `/item/delete` typescript type has been removed.
- The `/institutions/get`, `/institutions/get_by_id`, and `/institutions/search` now require
  `country_codes` to be passed in.

# 7.1.0

- Add support for Link Token get endpoint ([#354](https://github.com/plaid/plaid-node/pull/354))
  - `/link/token/get`

# 7.0.1

- Add `subtype` field for the InvestmentTransaction typescript definition

# 7.0.0

- Rename 'client_id' string to 'clientID' in errors ([#336](https://github.com/plaid/plaid-node/pull/336))
- Add typings for `getInstitutionById` with status ([#337](https://github.com/plaid/plaid-node/pull/337))
- Fix `AssetReportGetPdfResponse` binary response type ([#340](https://github.com/plaid/plaid-node/pull/340))

BREAKING CHANGES:

- Adds BACS support for payment initiation ([#334](https://github.com/plaid/plaid-node/pull/334))
- Fixes nullable typings for Account and AccountCommon ([#342](https://github.com/plaid/plaid-node/pull/342))

# 6.0.0

- Add typings for `merchant_name` to `Transaction` interface

BREAKING CHANGES:

- `plaid.Client` now accepts an object
- Removes the public key as input to `plaid.Client`. The public key is no longer needed by the API.
- Add support for the `/link/token/create` endpoint

# 5.2.0

- Improved typescript typings for `getHoldings` and `getInstitutionById`

# 5.1.0

- Improved typescript typings for `getInstitutionById`, `ClientOptions`, and `getWebhookVerificationKey`
- Make `getWebhookVerificationKey` compatible with async/await

# 5.0.0

- Replaced the deprecated `request` library with `axios`
- Removes support for the deprecated `/item/access_token/update_version` endpoint
- Updated license format in `package.json`
- Updates `PaymentRecipientGetResponse` typing

BREAKING CHANGES:

- `PaymentRecipientGetResponse.address` is now nullable
- Removes `plaidClient.updateAccessTokenVersion()`
- If your integration relies on passing custom `request` config to the `plaid.Client` constructor via the `options` argument, these options must be migrated to use `axios` equivalents.

# 4.11.0

- Add `client_user_id` field to the item add token endpoint ([#279](https://github.com/plaid/plaid-node/pull/279))
- Add `user_identity` field to the item add token endpoint ([#269](https://github.com/plaid/plaid-node/pull/269))
- Add missing `authorized_date` and `payment_channel` fields to the `Transaction` interface ([#266](https://github.com/plaid/plaid-node/pull/266))

# 4.10.0

- Add support for Sandbox set verification status endpoint ([#223](https://github.com/plaid/plaid-node/pull/223))
  - `/sandbox/item/set_verification_status`

# 4.9.0

- Add support for the item add token (BETA) ([#262](https://github.com/plaid/plaid-node/pull/262))

# 4.8.0

- Add a new `oauth` field to the `Institution` schema returned by `/institutions/` routes ([#255](https://github.com/plaid/plaid-node/pull/255))
- Add investment product status to the `Item` schema ([#258](https://github.com/plaid/plaid-node/pull/258))
- Add `transaction_code` field to the `Transaction` interface ([#257](https://github.com/plaid/plaid-node/pull/257))

# 4.7.0

- Add support for new Transactions Refresh endpoint ([#246](https://github.com/plaid/plaid-node/pull/246))
  - `/transactions/refresh/`

# 4.6.0

- Add support for new generic Processor Token endpoint ([#228](https://github.com/plaid/plaid-node/pull/228))
  - `/processor/token/create`
- Add support for webook verification ([#234](https://github.com/plaid/plaid-node/pull/234))
  - `/webhook_verification_key/get`

# 4.5.0

- Add support for new Deposit Switch product ([#237](https://github.com/plaid/plaid-node/pull/237))
  - `/item/import`
  - `/deposit_switch/create`
  - `/deposit_switch/get`
  - `/deposit_switch/token/create`

# 4.4.0

- Add support for new UK Payment Initiation product ([#232](https://github.com/plaid/plaid-node/pull/232))
  - `/payment_initiation/recipient/create`
  - `/payment_initiation/recipient/get`
  - `/payment_initiation/recipient/list`
  - `/payment_initiation/payment/create`
  - `/payment_initiation/payment/token/create`
  - `/payment_initiation/payment/get`
  - `/payment_initiation/payment/list`
- Add `consent_expiration_time` to the Item interface ([#233](https://github.com/plaid/plaid-node/pull/233))

# 4.1.0

- Add support for new Investments product ([#205](https://github.com/plaid/plaid-node/issues/205))
  - `/investments/transactions/get`
  - `/investments/holdings/get`

# 4.0.0

- Add support for [version `2019-05-29`](https://plaid.com/docs/api-upgrades/) of the Plaid API

# 3.1.2

- Allow client_app flag to be passed into the client config ([#196](https://github.com/plaid/plaid-node/issues/196))

# 3.1.1

- Add support for [`/sandbox/item/fire_webhook`][sandbox-item-fire-webhook] endpoint ([#191](https://github.com/plaid/plaid-node/pull/191))
- Migrate CI to CircleCI 2.0

# 3.1.0

- Fix flag name for retrieving institution display data, it is `include_optional_metadata`

# 3.0.0

- Remove direct integration endpoints since they are no longer supported
- `deleteItem` has been renamed `removeItem`
- Add `PlaidError` implementation

# 2.1.5

- Add `include_display_data` flag to institutions endpoints

# 2.1.1

- Fix handling of non-JSON bodies ([#136](https://github.com/plaid/plaid-node/issues/136))

# 2.1.0

- Add typescript typings ([#132](https://github.com/plaid/plaid-node/pull/132))

# 2.0.5

- Fix promise support for `createStripeToken` ([#129](https://github.com/plaid/plaid-node/pull/129))
- Fix type error for unexpected response body types [#128](https://github.com/plaid/plaid-node/pull/128))

# 2.0.4

- Add `createStripeToken` helper method (alias of `createProcessorToken(access_token, account_id, 'stripe', 'callback')`)

# 2.0.3

- Remove failing `POST /income/get` integration test

# 2.0.2

- Add `getIncome` method to retrieve [Income data](https://plaid.com/docs/api#income) for an Item
- `README` clarifications

# 2.0.1

- Remove use of `const` and `let` in favor of `var` to support older Node versions

# 2.0.0

- Refactor the entire library to support [Plaid's updated API](https://blog.plaid.com/improving-our-api)

[sandbox-item-fire-webhook]: https://plaid.com/docs/#firing-webhooks
