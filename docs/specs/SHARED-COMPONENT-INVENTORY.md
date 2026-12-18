# Shared and near-name OpenAPI components

<!-- Modified by Cursor -->

Inventory of components that share a name (or a near-name) across `docs/specs/src/` specs.
Generated from `npm run inventory:components` (`.inventory-report.json`) plus migration notes.

| Metric | Count |
|--------|------:|
| Specs scanned | 38 |
| Duplicate names (2+ specs) | 210 |
| Identical definitions | 73 |
| Conflicting definitions | 137 |
| Shared files under `docs/specs/shared/` | 7 |

Paths below are **source** filenames under `docs/specs/src/` (same basename as `generated/`).

## Already extracted to `docs/specs/shared/`

### `Api-Version_v1.yaml`

- **Component:** `headers:Api-Version`
- **Status:** Extracted
- **Specs (3):**
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
- **Notes:** Extracted to shared/Api-Version_v1.yaml.

### `FormItem_v1.yaml`

- **Component:** `schemas:FormItem`
- **Status:** Extracted
- **Specs (12):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
- **Notes:** Identical across new txn + OTW 3.0. Extracted to shared/FormItem_v1.yaml.

### `FundDistribution_v1.yaml`

- **Component:** `schemas:FundDistribution`
- **Status:** Extracted
- **Specs (10):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Identical oneOf shape. Extracted to shared/FundDistribution_v1.yaml.

### `PolicyNumber_v1.yaml`

- **Component:** `parameters:PolicyNumber`
- **Status:** Extracted
- **Specs (20):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** Identical path param (string 1–30). Extracted to shared/PolicyNumber_v1.yaml.

### `ProducerExternalIds_v1.yaml`

- **Component:** `schemas:ProducerExternalIds`
- **Status:** Extracted
- **Specs (3):**
  - `bookofbusiness_1.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** Extracted to shared/ProducerExternalIds_v1.yaml.

### `Error_v1.yaml`

- **Component:** `schemas:Error` + `schemas:ValidationError`
- **Status:** Extracted (renamed from `ValidationError_v1.yaml`)
- **Specs (16) — use `$ref` to `Error_v1`:**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `beneficiaryreplacement_1.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
- **Notes:** Canonical modern Error + nested ValidationError. Non-conforming specs listed in `SHARED-COMPONENT-DECISIONS.md`.

### `limit_v1.yaml`

- **Component:** `parameters:limit`
- **Status:** Extracted
- **Specs (5):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
- **Notes:** App-status pagination limit. Extracted to shared/limit_v1.yaml.

## Near-name collisions (different keys, same concept)

### correlationId / CorrelationId / CorrelationIdHeader

- **Notes:** Same tracing concept under three component names and mixed casing; also required vs optional and maxLength vs pattern forks.

#### `headers:correlationId`

- **Status:** Conflicting — keep inline
- **Specs (28, 3 variants):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 3 shapes: required+maxLength 100 vs optional+maxLength 100 vs bare string (appstatus_4.1 / push_2.1).

#### `headers:CorrelationId`

- **Status:** Conflicting — keep inline
- **Specs (2, 2 variants):**
  - `DocumentProcessing_1.0.0.yaml`
  - `beneficiaryreplacement_1.1.0.yaml`
- **Notes:** Pascal header; DocumentProcessing (pattern max 65) vs beneficiaryreplacement (required max 100).

#### `parameters:correlationId`

- **Status:** Conflicting — keep inline
- **Specs (12, 4 variants):**
  - `DocumentProcessing_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 4 variants — DocProcessing pattern65; SystematicProgram required; SWP/activated optional; appstatus bare string.

#### `parameters:CorrelationId`

- **Status:** Conflicting — keep inline
- **Specs (12, 2 variants):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `beneficiaryreplacement_1.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
- **Notes:** 2 variants — required (new txn Setup/Update) vs optional (beneficiaryreplacement, bookofbusiness).

#### `parameters:CorrelationIdHeader`

- **Status:** Conflicting — keep inline
- **Specs (10, 2 variants):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** 2 variants — required (FT2/OTW2–3) vs optional (FT1/OTW1/policyinquiry).

### AssociatedFirmId / associatedFirmId

- **Notes:** Same query concept; Pascal vs camel component key; required vs optional.

#### `parameters:AssociatedFirmId`

- **Status:** Conflicting — keep inline
- **Specs (21, 3 variants):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** 3 variants — required (new txn + OTW 2/3) vs optional (bookofbusiness, OTW1, policyinquiry) vs optional without minLength (fundtransfer_1.0.1).

#### `parameters:associatedFirmId`

- **Status:** Conflicting — keep inline
- **Specs (10, 2 variants):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Camel component key; required (SystematicProgram 2.0) vs optional (appstatus* + SWP).

### PolicyNumber / policyNumber

- **Notes:** PolicyNumber is identical and extracted; lowercase policyNumber has 3 forks (appstatus / systematic / activated).

#### `parameters:PolicyNumber`

- **Status:** Extracted → `shared/PolicyNumber_v1.yaml`
- **Specs (20):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** Identical path param (string 1–30). Extracted to shared/PolicyNumber_v1.yaml.

#### `parameters:policyNumber`

- **Status:** Conflicting — keep inline
- **Specs (9, 3 variants):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 3 forks — plain 1–30 vs $ref schema (activatedannuityincome) vs appstatus_4.1 exclude-path pattern.

### limit / Limit

- **Notes:** App-status uses limit (extracted); bookofbusiness/policyinquiry use Pascal Limit with different constraints.

#### `parameters:limit`

- **Status:** Extracted → `shared/limit_v1.yaml`
- **Specs (5):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
- **Notes:** App-status pagination limit. Extracted to shared/limit_v1.yaml.

#### `parameters:Limit`

- **Status:** Conflicting — keep inline
- **Specs (3, 2 variants):**
  - `bookofbusiness_1.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** Pascal Limit vs lowercase limit — near-name collision with parameters:limit.

### FormItem / formsItem

- **Notes:** FormItem extracted. DocumentProcessing alone uses formsItem (not in duplicate inventory as FormItem).

#### `schemas:FormItem`

- **Status:** Extracted → `shared/FormItem_v1.yaml`
- **Specs (12):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
- **Notes:** Extracted. Near-name: DocumentProcessing uses formsItem.

### RmdInfo / rmdInfo / RMDInfo

- **Notes:** Same RMD concept with three component name casings and differing shapes.

#### `schemas:RmdInfo`

- **Status:** Conflicting — keep inline
- **Specs (6, 4 variants):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
- **Notes:** Case/shape forks across systematic + OTW.

#### `schemas:rmdInfo`

- **Status:** Conflicting — keep inline
- **Specs (2, 2 variants):**
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Lowercase name; SWP family.

#### `schemas:RMDInfo`

- **Status:** Conflicting — keep inline
- **Specs (2, 2 variants):**
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
- **Notes:** UPPERCASE name; OTW/OTWQ 3.0.0.

### arrangementId / ArrangementId

- **Notes:** Camel vs Pascal parameter component names across SWP vs new txn Update APIs.

#### `parameters:arrangementId`

- **Status:** Identical (not yet extracted or deferred)
- **Specs (2):**
  - `SystematicProgramUpdate_2.0.0.yml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

#### `parameters:ArrangementId`

- **Status:** Conflicting — keep inline
- **Specs (5, 2 variants):**
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### BadRequest vs BadRequestError vs ErrorBadRequest (and siblings)

- **Notes:** Majority use *Error names. beneficiaryreplacement/producertraining use bare BadRequest/Unauthorized/…; paperless uses Error* prefix. Same HTTP semantics, incompatible component keys.

#### `responses:BadRequestError`

- **Status:** Conflicting — keep inline
- **Specs (29, 5 variants):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Dominant: $ref Error + correlationId header. Forks: DocumentProcessing (Pascal CorrelationId), bookofbusiness (+Api-Version), ceding (no correlationId).

## Same-name conflicts (high priority)

These share an exact component key but **differ structurally**. Keep inline until a decision is recorded in `SHARED-COMPONENT-DECISIONS.md`.

### `schemas:Error`

- **Status:** Conflicting — keep inline
- **Variants:** 8
- **Specs (34):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `beneficiaryreplacement_1.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `paperlessreplacements1.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `producertraining_1.0.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 8 structural variants across 34 specs (modern A, DocumentProcessing B, legacy txn C, paperless D, policyinquiry E/F, producertraining G). Keep inline until governance picks a shared Error_v1.

### `schemas:Party`

- **Status:** Conflicting — keep inline
- **Variants:** 12
- **Specs (21):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** ~12 variants — anyOf vs oneOf+discriminator; payee extensions; policyinquiry rich allOf.

### `schemas:PartyRelationship`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (28):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Enum casing OWNER… vs owner…; policyinquiry maxItems 6.

### `schemas:IndividualIdentity`

- **Status:** Conflicting — keep inline
- **Variants:** 12
- **Specs (30):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** ~12 variants — required taxId/type; name maxLength 105 vs 100; Unicode patterns (appstatus_4.1 / push_2.1).

### `schemas:EntityIdentity`

- **Status:** Conflicting — keep inline
- **Variants:** 11
- **Specs (30):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** ~11 variants — taxId required vs optional; name maxLength 180 vs 100.

### `schemas:IndividualParty`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (28):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Base Identity+PartyRelationship vs SystematicProgram + PartyExtension.

### `schemas:EntityParty`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (28):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Base Identity+PartyRelationship vs SystematicProgram + PartyExtension.

### `schemas:Address`

- **Status:** Conflicting — keep inline
- **Variants:** 7
- **Specs (15):**
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `beneficiaryreplacement_1.1.0.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 7 variants — PO_BOX_SEASONAL vs POBOXSEASONAL; policyinquiry adds OTHER; beneficiaryreplacement if/then.

### `schemas:Bank`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (14):**
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Underscore enums vs concatenated; routingNumber maxLength differences.

### `schemas:Producer`

- **Status:** Conflicting — keep inline
- **Variants:** 6
- **Specs (26):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `producertraining_1.0.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 6 shapes — simple {npn} vs optional npn vs discriminator producers vs bookofbusiness vs training.

### `schemas:Arrangement`

- **Status:** Conflicting — keep inline
- **Variants:** 11
- **Specs (12):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
- **Notes:** Product-specific arrangement shapes — keep local, not global shared.

### `schemas:GetArrangementRequestStatus`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (10):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
- **Notes:** 2 conflicting variants across Setup/Update families — not extracted.

### `schemas:RmdInfo`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (6):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
- **Notes:** Case/shape forks across systematic + OTW.

### `parameters:AssociatedFirmId`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (21):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** 3 variants — required (new txn + OTW 2/3) vs optional (bookofbusiness, OTW1, policyinquiry) vs optional without minLength (fundtransfer_1.0.1).

### `parameters:associatedFirmId`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (10):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Camel component key; required (SystematicProgram 2.0) vs optional (appstatus* + SWP).

### `parameters:policyNumber`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (9):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 3 forks — plain 1–30 vs $ref schema (activatedannuityincome) vs appstatus_4.1 exclude-path pattern.

### `headers:correlationId`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (28):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 3 shapes: required+maxLength 100 vs optional+maxLength 100 vs bare string (appstatus_4.1 / push_2.1).

### `responses:BadRequestError`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (29):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Dominant: $ref Error + correlationId header. Forks: DocumentProcessing (Pascal CorrelationId), bookofbusiness (+Api-Version), ceding (no correlationId).

### `responses:UnauthorizedError`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (29):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Same packaging forks as other *Error responses.

### `responses:ForbiddenError`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (29):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Same packaging forks as other *Error responses.

### `responses:NotFoundError`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (28):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Same packaging forks as other *Error responses.

### `responses:ConflictError`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (24):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Nearly identical packaging but still 2 fingerprints in inventory; also embeds local #/components refs to Error + correlationId. Not extracted until Error/correlationId freeze.

### `responses:InternalServerError`

- **Status:** Conflicting — keep inline
- **Variants:** 6
- **Specs (31):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `beneficiaryreplacement_1.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `producertraining_1.0.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Most variants; beneficiaryreplacement may use allOf requiring correlationId.

### `responses:TooManyRequestsError`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (29):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Same packaging forks; bookofbusiness may add Retry-After.

### `responses:ServiceUnavailableError`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (29):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `bookofbusiness_1.0.0.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Same packaging forks as other *Error responses.

## Other identical duplicates (not yet extracted)

Structurally identical across listed specs; safe extract candidates for a later wave.

### `parameters:applicationOriginId`

- **Status:** Identical (not extracted)
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `parameters:brokerNumber`

- **Status:** Identical (not extracted)
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `parameters:crdNumber`

- **Status:** Identical (not extracted)
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `parameters:npn`

- **Status:** Identical (not extracted)
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `parameters:producerNumber`

- **Status:** Identical (not extracted)
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:Charges`

- **Status:** Identical (not extracted)
- **Specs (4):**
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`

### `schemas:SummaryApplicationStatuses`

- **Status:** Identical (not extracted)
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `parameters:finishedCutoffDays`

- **Status:** Identical (not extracted)
- **Specs (3):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv2.yaml`

### `parameters:start`

- **Status:** Identical (not extracted)
- **Specs (3):**
  - `appstatus_3.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:TaxWithheldAmount`

- **Status:** Identical (not extracted)
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `parameters:arrangementId`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicProgramUpdate_2.0.0.yml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `parameters:commissionSplitPercent`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`

### `parameters:EndDate`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `parameters:endTime`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `parameters:eventId`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `parameters:offset`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `parameters:PartyRole`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `parameters:PartyStatus`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `parameters:StartDate`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `parameters:StartIndex`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `parameters:startTime`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `parameters:TransactionId`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `parameters:TransactionTypes`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyDatesResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyFundsResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyPartiesByIdResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyPartiesResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyPayoutsResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyProducersResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyRiderByIdResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyRidersResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicySummaryResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicySystematicProgramsResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyTransactionsResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyUnderlyingAssetsResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `responses:getPolicyValueResponse`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:applicationOrigin`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:Authorization`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:AuthorizationEntity`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:DeathDetails`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:EntityPayee`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`

### `schemas:EntityPayer`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `schemas:ErrorItem`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`

### `schemas:FundTransferFunds`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:Identification`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:IndividualPayee`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`

### `schemas:IndividualPayer`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `schemas:PartiesList`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:PartyExtension`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`

### `schemas:PayeeExtension`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`

### `schemas:Payer`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `schemas:PayerExtension`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `schemas:PayoutsList`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:PolicyDates`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:PolicyProducer`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:PolicyProducers`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:ProducerCommission`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:RestrictionReason`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:RidersList`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:SystematicProgramsList`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:taxId`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:TransactionAmountsFull`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`

### `schemas:TransactionAmountsFullRequest`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`

### `schemas:TransactionsList`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:UnderlyingAssets`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:Warning`

- **Status:** Identical (not extracted)
- **Specs (2):**
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

## Full conflicting inventory (remaining)

### `responses:MethodNotAllowedError`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (27):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `cedingpolicy_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Packaging forks (header name / presence).

### `responses:BadGatewayError`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (26):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Packaging forks (header name / presence).

### `responses:GatewayTimeoutError`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (26):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Packaging forks (header name / presence).

### `responses:UnprocessableEntityError`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (26):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `cedingcarrier_1.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Packaging forks (header name / presence).

### `responses:NotAcceptableError`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (25):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Packaging forks (header name / presence).

### `responses:PayloadTooLargeError`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (25):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Packaging forks (header name / presence).

### `responses:UnsupportedMediaTypeError`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (25):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DocumentProcessing_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Packaging forks (header name / presence).

### `parameters:correlationId`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (12):**
  - `DocumentProcessing_1.0.0.yaml`
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** 4 variants — DocProcessing pattern65; SystematicProgram required; SWP/activated optional; appstatus bare string.

### `parameters:CorrelationId`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (12):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `beneficiaryreplacement_1.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`
- **Notes:** 2 variants — required (new txn Setup/Update) vs optional (beneficiaryreplacement, bookofbusiness).

### `schemas:AuditTransSummation`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (12):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `FundTransfer_2.0.0.yml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:TaxWithholdingInstruction`

- **Status:** Conflicting — keep inline
- **Variants:** 7
- **Specs (12):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `schemas:Funds`

- **Status:** Conflicting — keep inline
- **Variants:** 6
- **Specs (11):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`
  - `cedingpolicy_1.0.0.yml`

### `parameters:CorrelationIdHeader`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (10):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** 2 variants — required (FT2/OTW2–3) vs optional (FT1/OTW1/policyinquiry).

### `schemas:Day2ArrangementConfirmationEvent`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (10):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `schemas:FundItem`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (10):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `schemas:GetWithdrawalRequestStatus`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (7):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `schemas:WithdrawalRequestStatus`

- **Status:** Conflicting — keep inline
- **Variants:** 7
- **Specs (7):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `parameters:TransactionSubType`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (6):**
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:CanSellValidation`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (6):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:cusip`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (6):**
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv2.yaml`

### `schemas:DocumentReview`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (6):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:EntityProducer`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (6):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:IndividualProducer`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (6):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:PayeeOrBeneficiary`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (6):**
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:PolicySummary`

- **Status:** Conflicting — keep inline
- **Variants:** 5
- **Specs (6):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:Producers`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (6):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:Suitability`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (6):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:SystematicProgram`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (6):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `parameters:ArrangementId`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (5):**
  - `AllocationsUpdate_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `parameters:cusip`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (5):**
  - `activatedannuityincome_1.0.1.yaml`
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `parameters:orderBy`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (5):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `parameters:sortOrder`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (5):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:Parties`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (5):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`
  - `cedingpolicy_1.0.0.yml`

### `schemas:TransactionAmounts`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (5):**
  - `fundtransfer_1.0.1.yaml`
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `parameters:trackingNumber`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:DetailApplicationStatus`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:Funding`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:Payee`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (4):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `schemas:Policies`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:PoliciesPagedResult`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:Policy`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:SearchSummaryApplicationStatusesRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 4
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:SummaryApplicationStatusesPagedResult`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (4):**
  - `appstatus_3.1.0.yaml`
  - `appstatus_4.1.0.yaml`
  - `appstatusv1.yaml`
  - `appstatusv2.yaml`

### `schemas:SystematicParty`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (4):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `parameters:Limit`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `bookofbusiness_1.0.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`
- **Notes:** Pascal Limit vs lowercase limit — near-name collision with parameters:limit.

### `schemas:Charge`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`

### `schemas:Email`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (3):**
  - `beneficiaryreplacement_1.1.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:FullSurrenderQuoteRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:FullSurrenderQuoteResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:FullSurrenderRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (3):**
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`

### `schemas:LoanDeduction`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:OneTimePartialWithdrawalQuoteRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:OneTimePartialWithdrawalRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 3
- **Specs (3):**
  - `onetimewithdrawal_1.0.1.yaml`
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`

### `schemas:PartialsWithdrawalQuoteResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:PartyRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:PayeeOrBeneficiaryRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `schemas:Phone`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `beneficiaryreplacement_1.1.0.yaml`
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:TaxQualification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (3):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`

### `headers:CorrelationId`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `DocumentProcessing_1.0.0.yaml`
  - `beneficiaryreplacement_1.1.0.yaml`
- **Notes:** Pascal header; DocumentProcessing (pattern max 65) vs beneficiaryreplacement (required max 100).

### `responses:BadRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `beneficiaryreplacement_1.1.0.yaml`
  - `producertraining_1.0.1.yaml`

### `responses:Forbidden`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `beneficiaryreplacement_1.1.0.yaml`
  - `producertraining_1.0.1.yaml`

### `responses:TooManyRequests`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `beneficiaryreplacement_1.1.0.yaml`
  - `producertraining_1.0.1.yaml`

### `responses:Unauthorized`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `beneficiaryreplacement_1.1.0.yaml`
  - `producertraining_1.0.1.yaml`

### `responses:UnsupportedMediaType`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `beneficiaryreplacement_1.1.0.yaml`
  - `producertraining_1.0.1.yaml`

### `schemas:actionSections`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:AllocationInstructionsResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `AllocationsSetUp_1.0.0.yaml`
  - `AllocationsUpdate_1.0.0.yaml`

### `schemas:ApplicationCancelledNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:ApplicationCompletedNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:ApplicationReceivedNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:ArrangementEndpoint`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:AutoRebalanceResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `RebalanceSetup_1.0.0.yaml`
  - `RebalanceUpdate_1.0.0.yaml`

### `schemas:CanSellNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:Day2SystematicProgramConfirmationEvent`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `SystematicProgramUpdate_2.0.0.yml`

### `schemas:Day2WithdrawalConfirmationEvent`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `onetimewithdrawal_2.0.1.yaml`
  - `onetimewithdrawal_3.0.0.yaml`

### `schemas:DCAResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `DollarCostAverageSetUp_1.0.0.yaml`
  - `DollarCostAverageUpdate_1.0.0.yaml`

### `schemas:DocReviewNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:FundingActionNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:FundingReceivedNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:FundSegment`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:FundTransferItem`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:FundTransferRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:FundTransferResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:GetFundTransferRequestStatus`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:IndexPerformanceLockResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `IndexPerformanceLockSetUp_1.0.0.yaml`
  - `IndexPerformanceLockUpdate_1.0.0.yaml`

### `schemas:InvestProduct`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:messageStatus`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `DocumentProcessing_1.0.0.yaml`
  - `paperlessreplacements1.yaml`

### `schemas:NewFollowUpNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:notificationMetadata`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:notificationStatus`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:PaginationMetadata`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatus_4.1.0.yaml`
  - `bookofbusiness_1.0.0.yaml`

### `schemas:PolicyFunds`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:PolicyValue`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:Product`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:reconciliation`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:Rider`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `policyinquiry.yaml`
  - `policyinquiry_2.1.1.yaml`

### `schemas:rmdInfo`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
- **Notes:** Lowercase name; SWP family.

### `schemas:RMDInfo`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `onetimewithdrawal_3.0.0.yaml`
  - `onetimewithdrawalquote_3.0.0.yaml`
- **Notes:** UPPERCASE name; OTW/OTWQ 3.0.0.

### `schemas:signatureInfo`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `DocumentProcessing_1.0.0.yaml`
  - `paperlessreplacements1.yaml`

### `schemas:SourceTypeNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:SubmitSystematicRMDRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`

### `schemas:SubmitSystematicWithdrawalRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `SystematicProgramSetUp_2.0.0.yml`
  - `systematicwithdrawalprogramsetup_1.0.1.yaml`

### `schemas:SuitabilityActionNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:SuitabilityDecisionNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:SystematicInvestmentResponse`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `SystematicInvestmentSetup_1.0.0.yaml`
  - `SystematicInvestmentUpdate_1.0.0.yaml`

### `schemas:TransactionAmountsFullSurrender`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`

### `schemas:TransactionAmountsPartials`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`

### `schemas:TransactionAmountsRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `onetimewithdrawalquote_1.0.1.yaml`
  - `onetimewithdrawalquote_2.0.1.yaml`

### `schemas:TransferAmountType`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `FundTransfer_2.0.0.yml`
  - `fundtransfer_1.0.1.yaml`

### `schemas:TransferNotificationBase`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:TransferRequestNotification`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `appstatuspushNotifications_1.1.1.yaml`
  - `appstatuspushNotifications_2.1.0.yaml`

### `schemas:UpdateSystematicRMDRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `SystematicProgramUpdate_2.0.0.yml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`

### `schemas:UpdateSystematicWithdrawalRequest`

- **Status:** Conflicting — keep inline
- **Variants:** 2
- **Specs (2):**
  - `SystematicProgramUpdate_2.0.0.yml`
  - `systematicwithdrawalprogramupdate_1.0.1.yaml`
