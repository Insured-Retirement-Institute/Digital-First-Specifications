# Shared Component Extraction Decisions

<!-- Modified by Cursor -->

Decision register for shared-component migration. Automation extracts **identical** definitions only. Conflicting same-name components stay **inline** until you choose Extract / `_v2` / Keep inline.

Run `npm run inventory:components` to refresh counts (writes `docs/specs/.inventory-report.json`).

Full name/near-name inventory with per-spec file lists and notes: [`SHARED-COMPONENT-INVENTORY.md`](SHARED-COMPONENT-INVENTORY.md).

## Extracted (identical — Phase 1)

| Shared file | Kind | Notes |
|-------------|------|-------|
| `PolicyNumber_v1.yaml` | parameters | Identical across ~20 specs |
| **`Error_v1.yaml`** | schemas | **Canonical** modern `Error` + nested `ValidationError` (formerly `ValidationError_v1.yaml`) |
| `FormItem_v1.yaml` | schemas | New txn + OTW 3.0 family |
| `FundDistribution_v1.yaml` | schemas | OTW / SWP / SystematicProgram |
| `ProducerExternalIds_v1.yaml` | schemas | bookofbusiness + policyinquiry |
| `Api-Version_v1.yaml` | headers | appstatus_4.1 / push_2.1 / bookofbusiness |
| `limit_v1.yaml` | parameters | appstatus family (identical across 5 specs) |
| **`PaginationMetaData_v1.yaml`** | schemas | Canonical offset- and token-based pagination metadata (+ shared base) |

`GetArrangementRequestStatus` was **not** extracted — 2 conflicting variants across Setup/Update families.

`ConflictError` still embeds local `#/components` refs to `Error` / `correlationId`. Specs that adopt `Error_v1` can extract `ConflictError` in a follow-up once the response header contract is frozen.

---

## `PaginationMetaData_v1.yaml` — canonical pagination metadata

**Shared file:** [`shared/PaginationMetaData_v1.yaml`](shared/PaginationMetaData_v1.yaml) — left as authored (two accepted pagination approaches).

Contains (both approaches share the same base fields):

- `SharedPaginationMetadata` — required `limit`; optional `orderBy`, `sortOrder` (`asc`|`desc`), `totalCount`
- `PaginationOffsetBasedMetadata` — offset-based approach (`offset` + shared fields)
- `PaginationTokenBasedMetadata` — token-based approach (`paginationToken` + shared fields)

Missing optional `orderBy` / `sortOrder` / `totalCount` on a local definition is **not** a blocker for adopting the matching shared schema.

### Specs that **conform** (use `PaginationMetaData_v1` via `$ref`)

| Spec | Shared schema |
|------|---------------|
| `appstatus_4.1.0.yaml` | `PaginationOffsetBasedMetadata` (local alias `PaginationMetadata`; local `nextOffset` removed) |
| `bookofbusiness_1.0.0.yaml` | `PaginationTokenBasedMetadata` (local alias `PaginationMetadata`; `nextPaginationToken` → `paginationToken`) |

### Specs that **do not conform** (inline / different paging shape — keep local)

| Spec | Why it does not match `PaginationMetaData_v1` |
|------|-----------------------------------------------|
| `appstatus_3.1.0.yaml` | Legacy embedded paging on paged results: `startIndex` / `itemsCount` / `totalItemsCount` (not a metadata object) |
| `appstatusv1.yaml` | Same legacy `startIndex` / `itemsCount` / `totalItemsCount` embedding |
| `appstatusv2.yaml` | Same legacy `startIndex` / `itemsCount` / `totalItemsCount` embedding |
| `policyinquiry.yaml` | Legacy embedded `startIndex` / `itemsCount` / `totalItemsCount` on resource payloads (e.g. `PolicyFunds`) |
| `policyinquiry_2.1.1.yaml` | Same legacy embedded `startIndex` / `itemsCount` / `totalItemsCount` on resource payloads |

Upgrade path: replace local pagination metadata (or extract embedded paging fields into a sibling `metadata` object) with `$ref`s into `PaginationOffsetBasedMetadata` or `PaginationTokenBasedMetadata`, then rebundle.

---

## `Error_v1.yaml` — canonical Error schema

**Shared file:** [`shared/Error_v1.yaml`](shared/Error_v1.yaml)

Contains:

- `components.schemas.Error` — required `code`, `message`, `timestamp`; dotted lowercase `code` pattern; optional `userMessage`, `correlationId`, `httpStatus`, `isRetryable`; `validationErrors` items `$ref` → `ValidationError`
- `components.schemas.ValidationError` — required `code`, `message`; optional `userMessage`, `path`

### Specs that **conform** (use `Error_v1` via `$ref`)

These source specs `$ref` `${SHARED_SPECS_BASE}/Error_v1.yaml#/components/schemas/Error` and `…/ValidationError`:

| Spec |
|------|
| `AllocationsSetUp_1.0.0.yaml` |
| `AllocationsUpdate_1.0.0.yaml` |
| `DollarCostAverageSetUp_1.0.0.yaml` |
| `DollarCostAverageUpdate_1.0.0.yaml` |
| `IndexPerformanceLockSetUp_1.0.0.yaml` |
| `IndexPerformanceLockUpdate_1.0.0.yaml` |
| `RebalanceSetup_1.0.0.yaml` |
| `RebalanceUpdate_1.0.0.yaml` |
| `SystematicInvestmentSetup_1.0.0.yaml` |
| `SystematicInvestmentUpdate_1.0.0.yaml` |
| `appstatus_4.1.0.yaml` |
| `appstatuspushNotifications_2.1.0.yaml` |
| `beneficiaryreplacement_1.1.0.yaml` |
| `bookofbusiness_1.0.0.yaml` |
| `onetimewithdrawal_3.0.0.yaml` |
| `onetimewithdrawalquote_3.0.0.yaml` |

### Specs that **do not conform** (inline / different Error shape — keep local)

| Spec | Why it does not match `Error_v1` |
|------|----------------------------------|
| `DocumentProcessing_1.0.0.yaml` | Variant B — required `code`,`message` only; inline validationErrors items **required**; no `timestamp` / modern fields |
| `FundTransfer_2.0.0.yml` | Variant C — legacy txn Error; validationErrors items not required |
| `SystematicProgramSetUp_2.0.0.yml` | Variant C — legacy txn |
| `SystematicProgramUpdate_2.0.0.yml` | Variant C — legacy txn |
| `activatedannuityincome_1.0.1.yaml` | Variant C — legacy txn |
| `cedingcarrier_1.0.0.yml` | Variant C — legacy txn |
| `cedingpolicy_1.0.0.yml` | Variant C — legacy txn |
| `fundtransfer_1.0.1.yaml` | Variant C — legacy txn |
| `onetimewithdrawal_1.0.1.yaml` | Variant C — legacy txn |
| `onetimewithdrawal_2.0.1.yaml` | Variant C — legacy txn |
| `onetimewithdrawalquote_1.0.1.yaml` | Variant C — legacy txn |
| `onetimewithdrawalquote_2.0.1.yaml` | Variant C — legacy txn |
| `systematicwithdrawalprogramsetup_1.0.1.yaml` | Variant C — legacy txn |
| `systematicwithdrawalprogramupdate_1.0.1.yaml` | Variant C — legacy txn |
| `paperlessreplacements1.yaml` | Variant D — `{ code: integer }` only |
| `policyinquiry.yaml` | Variant E — Pascal-letter code pattern; no `httpStatus` |
| `policyinquiry_2.1.1.yaml` | Variant F — like E + `httpStatus` |
| `producertraining_1.0.1.yaml` | Variant G — `errorCode` / `errorMessage` (incompatible field names) |
| `appstatusv1.yaml` | No modern `Error` / `ValidationError` shared adoption (older app-status family) |
| `appstatusv2.yaml` | No modern `Error` / `ValidationError` shared adoption |
| `appstatus_3.1.0.yaml` | No modern `Error` / `ValidationError` shared adoption |
| `appstatuspushNotifications_1.1.1.yaml` | No modern `Error` / `ValidationError` shared adoption |

Upgrade path: replace inline `Error` (and nested validation item schemas) with `$ref`s into `Error_v1.yaml`, then rebundle.

---

## Keep inline — other pending decisions

### B. Standard `*Error` responses

Dominant packaging vs DocumentProcessing (`CorrelationId`), bookofbusiness (`Api-Version` / `Retry-After`), ceding/producertraining (no correlationId header), beneficiaryreplacement (bare `BadRequest` names). **Keep inline** until correlationId header contract is frozen (Error body can already use `Error_v1` where listed above).

### C. correlationId family

| Component | Issue | Decision |
|-----------|-------|----------|
| `headers.correlationId` | 3 shapes (required/optional/bare) | Keep inline |
| `headers.CorrelationId` | DocProcessing vs beneficiaryreplacement | Keep inline |
| `parameters.correlationId` / `CorrelationId` / `CorrelationIdHeader` | Three names + required/optional | Keep inline |

### D. Firm / policy parameters

| Component | Issue | Decision |
|-----------|-------|----------|
| `AssociatedFirmId` / `associatedFirmId` | Pascal vs camel; required vs optional | Keep inline |
| `policyNumber` (lowercase) | 3 forks | Keep inline |
| `PolicyNumber` | Identical — **extracted** | Extracted |

### E. Party / identity / Address / Bank / Producer

| Component | Issue | Decision |
|-----------|-------|----------|
| `Party` | ~12 variants | Keep inline |
| `PartyRelationship` | OWNER vs owner vs maxItems 6 | Keep inline |
| `IndividualIdentity` / `EntityIdentity` | required/pattern forks | Keep inline |
| `EntityParty` / `IndividualParty` | + PartyExtension fork | Keep inline |
| `Address` / `Bank` | enum underscore vs concatenated | Keep inline |
| `Producer` | 6 shapes | Keep inline |
| `Arrangement` | product-specific | Keep **local** (do not global-share) |

### F. Near-name collisions

- `correlationId` ↔ `CorrelationId` ↔ `CorrelationIdHeader`
- `BadRequest` ↔ `BadRequestError` ↔ `ErrorBadRequest`
- `AssociatedFirmId` ↔ `associatedFirmId`
- `PolicyNumber` ↔ `policyNumber`
- `FormItem` ↔ `formsItem`
- `RmdInfo` ↔ `RMDInfo` ↔ `rmdInfo`
