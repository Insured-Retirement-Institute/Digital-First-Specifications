# Digital First Specifications

This repository contains:

* Published OpenAPI specifications for the Digital-First standards
* Published AsyncAPI specifications for Digital-First messaging and event-driven APIs
* Style Guide and Versioning conventions used for all OpenAPI specifications

## Published OpenAPI Specifications

Once a working group's API specification has been reviewed and approved by the [Governance Committee](https://www.irionline.org/about-iri/committees/operations-technology/), the OpenAPI specification is moved into this repository and published at [specs.dfa.irionline.org](https://specs.dfa.irionline.org), which is the published GitHub Page of this repository.

## Style Guide

The style guide provides rules, regulations, and recommendations for Digital-First standards.

### Style Conventions

Field naming
- **Booleans**: Should be prefixed with is or has.
- **Lists/Arrays**: Use plural nouns to represent the array itself and singular nouns to represent the elements within the array.
- **Descriptions**: Descriptions for fields, parameters, and endpoints should be reviewed against existing specifications and reuse consistent terminology and phrasing rather than introducing new wording for concepts that are already defined elsewhere.
- **Casing**: Field names must use camelCase. String enum values must use UPPER_SNAKE_CASE.

Type Definitions
- **Enumerations**: Enum definitions should be closed. Avoid keeping enums open using catch-all enum values. If an open enum value is required, you MUST use 'OTHER' and add a description field using the following convention: '<enum name>OtherDescription'. (EXAMPLE: fundingSourceOtherDescription:) Adding, removing, or renaming an enum value requires a new major version (see [Choosing the version level](#choosing-the-version-level)).
- **Object schemas**: Every object a payload can contain **must** be closed using `unevaluatedProperties: false`, so that it lists exactly the properties it allows. Closed schemas are what let senders be checked strictly (see [Compatibility rules](#compatibility-rules)).
  - Put the keyword on the schema that describes the whole object. A schema that exists only to be composed into others through `allOf` is left open, and each schema that composes it is closed. A closed building block would reject the properties declared beside it.
  - Use `unevaluatedProperties` rather than `additionalProperties`. On the composing schema it takes account of the properties its `allOf` branches and `$ref`s declare, which `additionalProperties` does not.
  - The exceptions are `extensions` properties (see [Extending the specification](#extending-the-specification)) and objects the specification explicitly defines as open-ended, such as a map with arbitrary keys.
- **Alternative shapes**: Where a schema uses `oneOf` to offer alternative object shapes, each alternative **must** include a required discriminator property whose value is a `const` unique to that alternative. Alternatives **must not** rely on property closure to tell them apart. Receivers ignore properties they do not recognize, so without a discriminator a valid payload can match more than one alternative and be rejected. The OpenAPI `discriminator` keyword may be added as a hint for tooling; the `const` values do the validating.
  <details>
    <summary>Example</summary>

    The two shapes below differ only in which optional properties they allow, so closure is the only thing that tells them apart.

    ```yaml
    Contact:
      oneOf:
        - $ref: '#/components/schemas/Phone'
        - $ref: '#/components/schemas/Email'
    Phone:
      type: object
      required: [value]
      properties:
        value: { type: string }
        extension: { type: string }
      unevaluatedProperties: false
    Email:
      type: object
      required: [value]
      properties:
        value: { type: string }
        isVerified: { type: boolean }
      unevaluatedProperties: false
    ```

    A sender checks this payload against the schemas as published, and it matches only `Phone`. A receiver ignores properties it does not recognize, so `Email` ignores `extension`, the payload matches both alternatives, and `oneOf` rejects it.

    ```json
    { "value": "555-0100", "extension": "12" }
    ```

    With a required `contactType` whose `const` value no other alternative can have, exactly one alternative matches for both sender and receiver.

    ```yaml
    Contact:
      oneOf:
        - $ref: '#/components/schemas/Phone'
        - $ref: '#/components/schemas/Email'
      discriminator:
        propertyName: contactType
        mapping:
          PHONE: '#/components/schemas/Phone'
          EMAIL: '#/components/schemas/Email'
    Phone:
      type: object
      required: [contactType, value]
      properties:
        contactType: { const: PHONE }
        value: { type: string }
        extension: { type: string }
      unevaluatedProperties: false
    Email:
      type: object
      required: [contactType, value]
      properties:
        contactType: { const: EMAIL }
        value: { type: string }
        isVerified: { type: boolean }
      unevaluatedProperties: false
    ```

    ```json
    { "contactType": "PHONE", "value": "555-0100", "extension": "12" }
    ```
  </details>

Custom headers
- **_correlationId_**: Optional custom header to be returned to the caller in response payload

Query String Parameters
- Sending **_Personally Identifiable Information (PII)_** as query string parameters such as names, addresses, email addresses, or account numbers, directly in URL query strings is a common practice to be avoided due to the significant privacy and security risks involved. 
- **_associatedFirmId_**: Optional query parameter for the associated firm ID

Regular Expressions
- There is no single universally adopted regex "standard," but Perl-Compatible Regular Expressions (PCRE) is the most widely supported and influential standard

Response Body Standards
  - Response body must only contain the resource or collection of resources that were requested (error responses are an exception to this rule.)
  - The response body should __BE__ the resource or array rather than an object that contains a named object or array that contains the data. Arbitrary renaming or nesting of single resources is disallowed.
  - **Metadata placement**
    - Transport and tracing metadata (e.g., `correlationId`) belongs in response headers.
    - Representation metadata that describes or navigates the payload belongs in a documented body envelope — not in ad-hoc wrapper objects.
  - **Exception — composite query results**: When a response delivers a collection together with metadata that describes or navigates *that collection* (e.g., pagination; see [Pagination](#pagination)), the body **may** use a standardized composite shape: a plural resource array plus a sibling `metadata` object. This is permitted only when:
    - The metadata fields are defined in this style guide (or an approved extension),
    - The metadata is intrinsically tied to the array in the same response, and
    - The shape uses the prescribed `metadata` sibling — not ad-hoc wrapper names.
  <details>
    <summary>Examples</summary>
    <code>
    {
      "attr1": "val1",
      "attr2": "val2",
      ...
    }
  </code>
    rather than
  <code>
    {
      "objName":
      {
        "attr1": "val1",
        "attr2": "val2",
        ...
      }
    }
  </code>
  and
  <code>
    [
      {
        "attr1": "val1",
        "attr2": "val2",
        ...
      },
      {
        "attr1": "val3",
        "attr2": "val4",
        ...
      },
      ...
    ]
  </code>
    rather than
  <code>
    {
      "arrayName": [
        {
          "attr1": "val3",
          "attr2": "val4"
        },
    ...
      ]
    }
  </code>
</details>

### Pagination

Pagination introduces inherent complexity and accuracy tradeoffs — it can be difficult to guarantee a perfectly consistent dataset across pages when underlying data may change between requests. Because accurate pagination can significantly increase implementation costs and reduce adoption, and because IRI DFA prefers simplicity over complexity, **pagination should be avoided unless necessary** (e.g., when the full dataset is too large to transfer within typical server or API-gateway limits).

When pagination is required, working groups must choose one of the two supported patterns based on their business requirements.

#### Choosing a pattern

Offset-based paging and cursor/token-based paging are paging patterns available for working groups to adopt. Neither pattern guarantees a moment-in-time snapshot of the data; concurrent writes may add, remove, or reorder resources between page requests. The patterns differ in their implementation complexity, dataset accuracy and how callers should handle responses.

| Concern | Offset-based | Cursor/token-based |
|---------|--------------|-------------------|
| Implementation effort/complexity | Med | Med/high depending on DB being used |
| Skipped or duplicated resources when data changes between requests | Expected; caller **must** deduplicate | Unlikely under stable sort order; iteration position is carried in the token |
| Dataset size | Suitable when fewer than ~10K resources | Suitable for large or unbounded datasets |
| Random access (e.g., "jump to page 5") | Supported via `offset` | Not supported |
| `totalCount` for "page X of Y" on a UI | Optional (discouraged unless required) | Optional (discouraged unless required) |

Use offset-based pagination when the business case accepts approximate completeness (with potentially incomplete or duplicated records) and the dataset stays small. Use cursor-based pagination when the caller must iterate the full result set reliably without missing/duplicated data (e.g., sync or export) or when the dataset may grow beyond ~10K resources.

> **Note on existing specifications**: Some published specs predate this guidance and use legacy field names (e.g., `start`, `startIndex`, `itemsCount`, `totalItemsCount`). New and revised specifications **must** follow the field names and response shape defined below.

#### Option 1 — Offset-based pagination

Query parameters:

| Parameter | Required | Description |
|-----------|----------|-------------|
| `offset` | No (default: `0`) | Zero-based index of the first resource to return. |
| `limit` | No | Maximum number of resources to return per page. The endpoint may return fewer resources than requested. |
| `orderBy` | No | Field name used to order resources in the result set. |
| `sortOrder` | No | Whether resources are ordered in ascending (`asc`) or descending (`desc`) order. |

Callers **must** be prepared to detect and handle duplicate resources across pages.

When the specified `offset` is greater than or equal to the total number of matching resources, the endpoint **must** return HTTP `200` with an empty resource array and omit `nextOffset` from `metadata`.

The API specification description for offset-based pagination endpoints **must** state the following:
- The data returned is **not** guaranteed to represent a moment-in-time snapshot of the data; concurrent writes may still affect results across pages.
- The caller **must** assume that, on occasion, some resources may be missing from the result set due to concurrent writes.
- The caller **must** be prepared to handle the same resource appearing on multiple pages (i.e., be able to de-duplicate resources in the result set). In this warning, also include the unique field (e.g., `id`) to be used for deduplication.
- When an endpoint supports sorting, the API specification **must** document the `orderBy` and `sortOrder` values that provide the most stability across pages — typically a unique, stable identifier.
- The endpoint may return a lower `limit` than the one requested by the caller.

#### Option 2 — Cursor/token-based pagination

Use cursor-based pagination when stable iteration through the result set is required, or when the dataset may be large or unbounded.

Query parameters:

| Parameter | Required | Description |
|-----------|----------|-------------|
| `paginationToken` | No | Opaque token returned by the server identifying the position in the result set. Omit on the first request. |
| `limit` | No | Maximum number of resources to return per page. The endpoint may return fewer resources than requested. |
| `orderBy` | No | Field name used to order resources in the result set. Must not change on subsequent requests in the same paginated session. |
| `sortOrder` | No | Whether resources are ordered in ascending (`asc`) or descending (`desc`) order. Must not change on subsequent requests in the same paginated session. |

Key technical implementation requirements:
- The `paginationToken` **must** be treated as opaque by callers. Implementors should encode the token (e.g., base64) to discourage interpretation.
- The token **must** encode sufficient state to resume iteration (including sort order when applicable). On subsequent requests, `orderBy` and `sortOrder` **must** match the values used to start the paginated session, or the endpoint **must** reject the request.
- `orderBy` options **should** include a unique, stable field (alone or as a tie-breaker) to ensure deterministic token generation.
- Implementors **must not** include sensitive information (e.g., SSN) in the token — the token is transmitted as a query parameter and may appear in server logs and browser history (see [Query String Parameters](#style-conventions) regarding PII in URLs).

The API specification description for token-based pagination endpoints **must** state the following:
- Pagination is **not** guaranteed to represent a moment-in-time snapshot; resources added or removed after the session starts may not appear in the result set.
- Pagination **does** provide stable forward iteration: callers should not receive skipped or duplicated resources under normal concurrent writes when using tokens as returned.
- When an endpoint supports sorting, the API specification **must** document the `orderBy` and `sortOrder` values that provide the most stability across pages — typically a unique, stable identifier.
- The endpoint may return a lower `limit` than the one requested by the caller.

#### Common response schema

Paginated responses are a composite query result (see Response Body Standards above): a plural resource array (named for the resource type, e.g., `policies`) and a sibling `metadata` object. Do not mix offset and cursor continuation fields in the same response — include only the fields applicable to the pattern in use.

| Field | Type | Applies to | Description |
|-------|------|------------|-------------|
| `offset` | integer | Offset-based only | Zero-based index of the first resource in this page. |
| `limit` | integer | Both | The page size used for this response (may be less than requested). |
| `nextOffset` | integer | Offset-based only | Offset to use to retrieve the next page. **Omit** when no further pages exist. |
| `nextPaginationToken` | string | Cursor-based only | Token to pass as `paginationToken` to retrieve the next page. **Omit** when no further pages exist. |
| `totalCount` | integer | Both (optional) | Total number of resources matching the query (before pagination). |

Note: Use of `totalCount` is discouraged unless the business case requires it, as it can be expensive to calculate.

**Offset-based example:**

```json
{
  "policies": [
    { "id": "001234" },
    { "id": "001235" }
  ],
  "metadata": {
    "offset": 0,
    "limit": 2,
    "nextOffset": 2,
    "totalCount": 100
  }
}
```

**Cursor-based example:**

```json
{
  "policies": [
    { "id": "001234" },
    { "id": "001235" }
  ],
  "metadata": {
    "limit": 2,
    "nextPaginationToken": "eyJvZmZzZXQiOjJ9"
  }
}
```

**Last page** (both patterns): omit `nextOffset` or `nextPaginationToken` from `metadata`. An empty resource array with no continuation field indicates the caller has reached the end of the result set.

### Standard Error Schema

Every Digital-First specification uses the same `Error` object as the body of every error response (HTTP `4xx`/`5xx`). Specifications **must** copy the `Error` and `ValidationError` schemas below unchanged.

The same `Error` object is also used wherever a failure is reported without its own HTTP response: a failed asynchronous job, a rejection event, or one failed item in a bulk result. In those places `httpStatus` is omitted.

A request whose items succeed or fail independently is **not** an error: respond `2xx` with a result per item, and give each failed item its own `Error`.

#### Handling rules

- Clients decide how to react from the HTTP status (or, for an embedded error, from `isRetryable`), and use `code` for specific handling.
- Clients **must** ignore properties they do not recognize, as every receiver does (see [Compatibility rules](#compatibility-rules)).
- Each specification **must** document the error codes it returns. A published code keeps its meaning, so clients may switch on it; they must still handle codes they do not know by HTTP status.
- `message`, `userMessage`, and `validationErrors` **must not** contain stack traces, credentials, or the values of sensitive fields such as tax IDs or dates of birth; identify the field by `path` instead.

#### Error fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `code` | string | Yes | Machine-readable error identifier in the format `domain.category.subcategory` (e.g., `fundtransfer.business.insufficient-funds`). Lowercase letters, digits, hyphens, and underscores; maximum 100 characters. |
| `message` | string | Yes | Developer-facing explanation of what went wrong and, when known, what to change. For logs and support — not for display to end users, and not for program logic. |
| `userMessage` | string | No | Plain-language text a portal or app may show its end user. No codes, field names, or internal details. Generic text is fine when the problem is not the end user's to fix. If absent, clients should show their own generic message. |
| `timestamp` | string (date-time) | Yes | When the error was detected, in UTC (RFC 3339, ending in `Z`). |
| `correlationId` | string | Yes, in HTTP error responses | The value of the request's correlation header, or a server-generated value if the caller sent none. In an embedded error, the correlation ID of the request that started the work, if there was one. |
| `httpStatus` | integer | No | Copy of the HTTP response status (`400`–`599`), for logs and for systems that forward the body without the status line. If present it **must** equal the response status; the response status wins if they differ. Omit in embedded errors. |
| `isRetryable` | boolean | No | Whether sending the identical request again may succeed. If absent, follow HTTP conventions: retry `429` and `503` after `Retry-After`, and do not retry other `4xx`. A `5xx` on a request that is not idempotent (such as a POST that moves money) may have taken effect, so check the resource's status before resubmitting. |
| `validationErrors` | array | No | The individual problems behind this error, such as each invalid field or failed business rule. Omit when there is only the top-level error. Entries do not nest and never change the HTTP status. |

#### ValidationError fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `code` | string | Yes | Machine-readable identifier for this problem, in the same format as `Error.code`. |
| `message` | string | Yes | Developer-facing explanation of this problem. |
| `userMessage` | string | No | End-user text for this problem, suitable for showing next to the related input. |
| `path` | string | No | JSON Pointer (RFC 6901) to the field in the request body, such as `/owners/0/taxId`. Omit when the problem is not tied to one field. |

#### HTTP Status Codes and User Messages

Each working group decides which HTTP status codes its specification returns and which of those codes need a `userMessage`. The codes below usually mean a technical or infrastructure problem that an end user can't fix. A `userMessage` is **not required** for them. The required fields (`code`, `message`, `timestamp`, and `correlationId`) still apply.

| Status | Name | When it happens |
|--------|------|-----------------|
| 405 | Method Not Allowed | The endpoint does not support the HTTP method used (for example, a `DELETE` sent to a read-only endpoint). |
| 407 | Proxy Authentication Required | A proxy between the client and the server needs authentication first. |
| 408 | Request Timeout | The server did not receive the complete request in time. |
| 414 | URI Too Long | The request URL is longer than the server will accept. |
| 415 | Unsupported Media Type | The request body is in a format the endpoint does not accept. |
| 429 | Too Many Requests | The client has sent too many requests in a given time. Retry after the `Retry-After` period. |
| 5XX | Server Errors | The server is down or has another technical problem. |

These are suggestions, not requirements. A working group may still include a `userMessage` for any of these codes if it helps its users.

**Example:**

```json
{
  "code": "fundtransfer.validation.invalid-request",
  "message": "Request body failed validation; see validationErrors.",
  "userMessage": "Some of the information you entered needs to be corrected.",
  "correlationId": "3f2c9a1e-5b7d-4e8f-9a0b-1c2d3e4f5a6b",
  "timestamp": "2026-10-07T14:32:05Z",
  "httpStatus": 400,
  "validationErrors": [
    {
      "code": "fundtransfer.validation.required",
      "message": "transferAmount is required.",
      "path": "/transferAmount"
    }
  ]
}
```

All specifications **must** use the following schema definitions. Copy the entire block below into your specification. If your specification already has `components:` and `schemas:` lines, paste only the `Error` and `ValidationError` definitions under your existing `schemas:` line.

```yaml
components:
  schemas:
    Error:
      type: object
      description: |
        Clients decide how to react from the HTTP status (or, for an
        embedded error, from `isRetryable`), and use `code` for specific
        handling. Clients MUST ignore properties they do not recognize.

        `message`, `userMessage`, and `validationErrors` MUST NOT contain
        stack traces, credentials, or the values of sensitive fields such
        as tax IDs or dates of birth; identify the field by `path` instead.
      required:
        - code
        - message
        - timestamp
      properties:
        code:
          type: string
          pattern: '^[a-z][a-z0-9_-]*\.[a-z][a-z0-9_-]*\.[a-z][a-z0-9_-]*$'
          maxLength: 100
          description: |
            Machine-readable error identifier, `domain.category.subcategory`,
            for example `fundtransfer.business.insufficient-funds`. Lowercase
            letters, digits, hyphens, and underscores. Each specification
            documents the codes it returns. A published code keeps its
            meaning, so clients may switch on it; they must still handle
            codes they do not know by HTTP status.
          examples:
            - fundtransfer.validation.invalid-request
        message:
          type: string
          minLength: 1
          description: |
            Developer-facing explanation of what went wrong and, when known,
            what to change. For logs and support, not for display to end
            users, and not for program logic.
          examples:
            - transferAmount is required.
        userMessage:
          type: string
          minLength: 1
          description: |
            Optional. Plain-language text a portal or app may show its end
            user. No codes, field names, or internal details. Generic text
            ("We could not complete your request. Please try again later.")
            is fine when the problem is not the end user's to fix. If absent,
            clients should show their own generic message.
          examples:
            - Some of the information you entered needs to be corrected.
        correlationId:
          type: string
          description: |
            The value of the request's correlation header, or a value the
            server generated if the caller sent none. Required in HTTP error
            responses. In an embedded error, the correlation ID of the
            request that started the work, if there was one.
          examples:
            - 3f2c9a1e-5b7d-4e8f-9a0b-1c2d3e4f5a6b
        timestamp:
          type: string
          format: date-time
          description: When the error was detected, in UTC (RFC 3339, ending in `Z`).
          examples:
            - '2026-10-07T14:32:05Z'
        httpStatus:
          type: integer
          minimum: 400
          maximum: 599
          description: |
            Optional copy of the HTTP response status, for logs and for
            systems that forward the body without the status line. If
            present it MUST equal the response status, and the response
            status wins if they differ. Omit it in embedded errors, which
            have no HTTP status.
          examples:
            - 400
        isRetryable:
          type: boolean
          description: |
            Whether sending the identical request again may succeed. If
            absent, follow HTTP conventions: retry 429 and 503 after
            `Retry-After`, and do not retry other 4xx. A 5xx on a request
            that is not idempotent (such as a POST that moves money) may
            have taken effect, so check the resource's status before
            resubmitting.
        validationErrors:
          type: array
          minItems: 1
          description: |
            The individual problems behind this error, such as each invalid
            field or failed business rule. Omit when there is only the
            top-level error. Entries do not nest, and they never change the
            HTTP status: the top-level `code` describes the failure as a
            whole.
          items:
            $ref: '#/components/schemas/ValidationError'
      unevaluatedProperties: false

    ValidationError:
      type: object
      description: One specific problem within an `Error`.
      required:
        - code
        - message
      properties:
        code:
          type: string
          pattern: '^[a-z][a-z0-9_-]*\.[a-z][a-z0-9_-]*\.[a-z][a-z0-9_-]*$'
          maxLength: 100
          description: Machine-readable identifier for this problem, in the same format as `Error.code`.
          examples:
            - fundtransfer.validation.required
        message:
          type: string
          minLength: 1
          description: Developer-facing explanation of this problem.
          examples:
            - transferAmount is required.
        userMessage:
          type: string
          minLength: 1
          description: Optional end-user text for this problem, suitable for showing next to the related input.
          examples:
            - Enter an amount to transfer.
        path:
          type: string
          description: |
            JSON Pointer (RFC 6901) to the field in the request body, such as
            `/owners/0/taxId`. Omit when the problem is not tied to one
            field.
          examples:
            - /transferAmount
      unevaluatedProperties: false
```


Data definitions  
- **_policyNumber_** is the term used to describe the unique identifier of the policy.
- **_producer_** is the preferred nomenclature when referring to licensed/appointed professional or firm selling products.
  - **_producerNumber_**: Carrier assigned unique identifier
  - **_npn_**: National Producer Number
  - **_crdNumber_**: Central Registration Depository number
- **_party_** is the term used to describe a party to the policy (that is not a producer) and may be an individual or another legal entity.
- Describing individuals and entities
  - **_firstName_**
  - **_middleName_**
  - **_lastName_**
  - **_taxId_**
  - **_name_** (for business/entity)
- **_cusip_** is the 9-character Committee on Uniform Securities Identification Procedures (CUSIP) code that uniquely identifies a security. All specifications **must** use the following:
```yaml
  cusip:
    description: CUSIP
    type: string
    minLength: 9
    maxLength: 9
    pattern: ^[A-Z0-9]{1,9}$
    examples: ["401B23458"]
```

## Bulk Asynchronous Request Pattern

For requests that return data sets too large or too time-consuming to return in a single synchronous response, Digital-First specifications adopt a standardized bulk asynchronous request pattern. This pattern was reviewed and approved by the Governance Committee and applies to any working group's API that needs bulk or long-running data retrieval.

The pattern is industry-aligned with established async integration patterns (RFC 7240 `Prefer: respond-async`, AWS S3 presigned URLs, webhook-based data export flows).

### Pattern Overview

The pattern has four interactions between two parties — the **Requestor** (the caller) and the **Data Provider** (the responding system, optionally fronted by a hub or intermediary):

1. **Bulk Request (Requestor → Data Provider).** The Requestor submits a `POST` request describing what data is needed. The Data Provider validates the request and responds with `202 Accepted` and a body containing a unique `requestId` and a `statusUrl` for polling.
2. **Data-Ready Notification (Data Provider → Requestor, webhook).** When the data is prepared, the Data Provider calls the Requestor's pre-registered callback URL with a notification payload describing how to retrieve the result (file identifier, expiration, checksum, size, etc.).
3. **File Download (Requestor → Data Provider).** The Requestor retrieves the prepared data via `GET`, either from a hub-mediated endpoint using the file identifier from the notification, or from a presigned URL contained in the notification.
4. **Status Lookup (Requestor → Data Provider).** At any time after the original request, the Requestor may `GET` the `statusUrl` to check the current state of the request and — when complete — retrieve the same payload that was (or will be) delivered via webhook. This endpoint is the recovery mechanism for missed or undelivered notifications and is **required** of any bulk async implementation.

Complete normative detail — required endpoints, naming guidance, response codes, status semantics, notification payload schemas, webhook security requirements, error code taxonomy, timing expectations, and intermediary handling — is in **[bulk-async-pattern.md](bulk-async-pattern.md)**.

## Versioning

All Digital-First specifications follow [Semantic Versioning (SemVer)](https://semver.org/) to convey the meaning of changes in a release. A version number is MAJOR.MINOR.PATCH, and each level is a promise about whether implementations keep working together:

- **MAJOR**: implementations on different major versions may not work together. Trading partners coordinate the upgrade.
- **MINOR**: implementations on any minor versions of the same major version keep working together for everything they already supported. Using a new optional capability requires both partners to support it. Firms adopt minor versions on their own schedule.
- **PATCH**: a wording or documentation correction. No requirement on implementations changes.
- Additional labels for pre-release and build metadata are available as extensions to the MAJOR.MINOR.PATCH format (for example, `-rc.1`, `-beta`)

Individual firms decide the versions they will support. Firms can support multiple versions if they choose.

### Choosing the version level

Carriers and distributors both send and receive, and each upgrades on its own schedule. A change is therefore compatible only if it works in both directions: an older sender with a newer receiver, and a newer sender with an older receiver. Few kinds of change pass that test. Only the first four rows below avoid a new major version.

| Change | Level | Reason |
|--------|-------|--------|
| Wording or documentation fix that changes no requirement on implementations | Patch | Nothing to implement. |
| New optional property, request header, or query parameter that is safe to ignore | Minor | Older receivers ignore it; newer receivers handle its absence. |
| New endpoint or operation that is independent of existing ones | Minor | Existing exchanges are unchanged; partners adopt it when both support it. |
| New response header, documented error code, or `4xx`/`5xx` response; marking a property, parameter, or operation deprecated | Minor | Older implementations ignore it or handle it by HTTP status. |
| New optional property that changes the meaning of existing properties | Major | Older receivers would silently misread the message. |
| Clarification that makes a previously conforming implementation non-conforming | Major | Someone has to change their system, even if only description text changed. |
| Any change to an enum's values | Major | Older receivers reject a value they do not know; removing or renaming a value breaks the other direction. |
| Tightening or loosening a constraint (length, format, range) | Major | A looser rule lets newer senders send values older systems cannot store. |
| New required property, required ↔ optional, rename, removal, type or format change | Major | Breaks one direction or the other. |

- A patch revision **must not** change any requirement on implementations.
- A minor revision **must not** make non-conforming any implementation that conformed to an earlier revision of the same major version. A minor revision **may** add optional properties, optional request headers and query parameters, response headers, documented error codes, `4xx`/`5xx` responses, deprecation markings, and independent endpoints or operations, and nothing else.
- A property, header, or query parameter added in a minor revision **must not** change the meaning of anything defined in an earlier revision. A property that adds a currency or unit to an existing amount looks harmless, but an older receiver would ignore it and process the amount incorrectly. A query parameter that filters results is not safe to ignore either: an older server would return unfiltered data.
- Any change not permitted in a patch or minor revision **must** be published as a new major version. Changes that are easy to mistake for minor: a new `oneOf` alternative, a new `2xx` or `3xx` response on an existing operation, a new allowed value for an existing parameter, a changed default value, and pagination a caller cannot opt out of.

Enum changes are major even on an optional property. An older receiver cannot treat a value it does not recognize as if the property were absent, because the sender did send something. Suppose a payment mode allows `MONTHLY` and `ANNUAL`, and `QUARTERLY` is added. An older receiver that fell back to its default for a missing payment mode would process the contract incorrectly, with no error. Rejecting the message is the safer failure.

### API Versioning
- APIs will use the major version at the URL level. For example, an API with a version of 1.2.1 would use the following URL:
  - URL: https://example-api.com/v1/products
- Each major version has its own URL, so two major versions can run side by side.
- Minor and patch versions **must not** appear in the URL and are not sent in a request header. Minor versions of one major version work together, so a caller does not need to say which one it implements. The full version (for example, 1.2.1) is documented in the specification's `info.version` field.

Individual firms decide the versions they will support. Firms can support multiple versions if they choose.

### Compatibility rules

These rules are what make the minor-version promise hold. They apply to OpenAPI specifications.

Schemas
- Every object a payload can contain is described by a closed schema (see [Style Conventions](#style-conventions)).
- Each schema has a strict reading and a lenient reading. The strict reading is the schema as published. The lenient reading is the same schema with property closure removed at every object level, including nested and referenced schemas.
- A working group may publish a lenient copy of a specification for convenience. It **must** be generated from the published schema so the two cannot drift apart.

Senders
- Every payload an implementation sends **must** conform to the strict reading of the schemas for the specification version it implements. Implementers may guarantee this through runtime validation or through generated code.
- Implementations **must not** send properties the specification does not define, except within an `extensions` object the specification declares or an object it defines as open-ended.

Receivers
- A receiver **must** validate every payload it receives against the lenient reading of its version's schemas, so it accepts and ignores unrecognized properties at every object level.
- An unrecognized property **must not**, by itself, cause a payload to be rejected, and **must** have no effect on how the receiver processes the payload.
- A receiver **must** enforce every other constraint of the lenient reading, including data types, required properties, and enum values.
- A receiver **may** ignore the contents of an `extensions` object it has not agreed to with the sender.
- A server **must** ignore query parameters it does not recognize.
- A caller **must** handle a response status it does not recognize as the generic status of its class (for example, an unrecognized `4xx` as `400`).

The result: a sender on version 2.5 can include a property added in 2.4, and a receiver on 2.3 ignores it. A sender's mistakes, such as a misspelled property or a stray internal field, are caught where they originate.

Strict or lenient depends on which way a message travels. At a single operation such as `POST /v1/products`, both partners apply both readings:

| Message | Caller reads it | Server reads it |
|---------|-----------------|-----------------|
| Request | Strict (it is sending) | Lenient (it is receiving) |
| Response | Lenient (it is receiving) | Strict (it is sending) |

A shared component can appear in both the request and the response, so the same schema is read strictly and leniently at the same operation.

> **Note on existing specifications**: The rules in [Choosing the version level](#choosing-the-version-level) apply to every revision published from now on. Closing the schemas of a published specification, or adding discriminators to it, is itself a breaking change, so an existing specification adopts closed schemas (including the closed `Error` and `ValidationError`), discriminators, and the sender and receiver rules in its next major version. Until then, a minor revision that adds an optional property relies, as it does today, on receivers tolerating properties they do not recognize, and receivers of existing specifications **should** ignore them. New specifications follow all of these rules from their first version.

### Messaging Versioning

Messaging standards apply Semantic Versioning through two levels of versioning that serve distinct purposes:

- **Topic version** = MAJOR version (API version / contract boundary)
- **Payload version** = MINOR version (backward-compatible evolution within a topic)

This ensures safe evolution of event contracts, consumer protection from breaking changes, and scalable governance across domains.

**Messaging specs should include both the topic and payload versions in each definition**

The rules in [Choosing the version level](#choosing-the-version-level) and [Compatibility rules](#compatibility-rules) apply to OpenAPI specifications. They do not yet apply to messaging specifications.

#### Topic (Taxonomy) Versioning

**Standard format:**

```
<domain>.<entity>.<eventType>.v<version>
```

**Examples:**

```
policy.contract.created.v1
policy.contract.created.v2
```

**Purpose**

- Defines the contract boundary
- Controls routing and subscription behavior
- Separates breaking changes


#### Payload Versioning

**Standard format (within message metadata):**

```json
{
  "eventType": "policy.contract.created",
  "version": "1.2"
}
```

**Purpose**

- Tracks schema evolution within a stable contract
- Supports minor enhancements
- Maintains backward compatibility


#### Combined Example

**Topic:**

```
policy.contract.created.v1
```

**Message:**

```json
{
  "eventId": "12345",
  "eventTimestamp": "2026-06-09T10:15:00Z",
  "eventType": "policy.contract.created",
  "version": "1.2",
  "sourceSystem": "policy-admin",
  "correlationId": "abc-789",
  "payload": {
    "contractId": "C10001",
    "policyNumber": "P98765",
    "issueDate": "2026-06-01",
    "customerId": "U12345"
  }
}
```
 
## API definition format

API definitions will utilize [OpenAPI 3.1.X](https://swagger.io/specification/) specifications

## Tagging & Releases

Git tags and GitHub releases mark specific points in the project’s history as official, shareable versions.  
They provide a clear, immutable reference for users and automation tools to download or deploy a stable build.

Follow **Semantic Versioning (MAJOR.MINOR.PATCH)** as defined in [Versioning](#versioning), e.g. `v1.2.3`  
- Optional pre-release suffixes: `-rc.1`, `-beta`

### Tagging
Use **annotated tags** on the main (stable) branch:
```bash
git tag -a v1.2.3 -m "Release v1.2.3"
git push origin v1.2.3
```
Tags are immutable—never overwrite an existing tag.

### Creating Releases on GitHub
Each GitHub Release should correspond to a tag. Releases provide a user-facing summary of what changed, include release notes, and may include built artifacts.

When drafting a release:
1. Choose or create the appropriate tag.
2. Select the correct target branch (usually `main` or the stable branch).
3. Provide a meaningful title.
4. Write release notes summarizing new features, breaking changes, bug fixes, and any migration steps or compatibility concerns. Properly attribute contributing PRs or issues.
5. Indicate if the release is a pre-release if it is not yet stable.

Include assets if relevant—binaries, installable packages, archives, etc. (GitHub automatically provides `.zip` and `.tar.gz` of the source at that tag.)

## Workflow / Policies & Governance

**Pull-request merges to `main` require two approvers.** All changes destined for the stable branch must be merged via a pull request and receive at least two approvals before merging.

**Restrict tagging and releasing to authorized maintainers.** Only individuals with appropriate permissions (e.g., maintainers) may approve and create releases or tags. This ensures quality control and prevents accidental or unauthorized releases.

### Automated pull-request checks

Every pull request targeting `main` runs the **PR Checks** workflow, which reports two independent checks:

- **Validate OpenAPI specs** — validates every file in `docs/specs/` against the OpenAPI 3.1 schema. This is stricter than what the published spec viewer requires, so it catches structural defects that would otherwise render without complaint (for example, a required `description` left empty, or a key indented at the wrong level).
- **Build data dictionary** — regenerates the data dictionary and packages the site the same way the publish workflow does, so a specification that breaks publication is caught on the pull request instead of after the merge.

Run both locally before opening a pull request:

```bash
npm ci
npm run validate:specs
npm run build:dictionary
```

See [Validating Specifications](docs/CONTRIBUTING.md#validating-specifications) for how to interpret validation errors.

## Implementation Considerations

### Versioning

- Individual firms decide the versions they will support.
- Firms can support multiple versions if they choose.

### Extending the specification

- The focus of the standard specification is to specify the data structures and how they are used in API requests and responses to ensure consistency across implementations. 
- Implementers **must not** add custom fields to the data structures a specification defines, or otherwise modify them (see [Compatibility rules](#compatibility-rules)).
- Fields that trading partners agree on between themselves go in an `extensions` property. A working group chooses which objects carry one and declares it there as an optional property whose schema is `type: object` and is left open. A sender may use `extensions` only on objects where the specification declares it.
- The contents of `extensions` are agreed between the sending and receiving firms and are outside the standard. A receiver may ignore contents it has not agreed to with the sender.
- It is recommend that custom headers be used to facilitate exchange of request meta-data that allows the receiver to process the request correctly or for tracking purposes. - Example: a service provider may require that distributors include sourceFirmId and targetFirmId and correlationId header fields to facilitate transmission of the data to downstream carriers that would not necessarily be required in direct API integration between distributor and carrier.

### Authentication

- Individual firms decide the authentication mechanism they will support. Parties are free to decide how their integrations will authenticate with one another.

## Change subsmissions and reporting issues and bugs

Security issues and bugs should be reported directly to Hannah Pikus at hpikus@irionline.org and Matthew Hendrickson at mhendrickson@irionline.org. Issues and bugs can be reported directly within the issues tab of a repository. Change requests should follow the standards governance workflow outlined on the [main page](https://github.com/Insured-Retirement-Institute).

## Code of conduct

See [code of conduct](https://github.com/Insured-Retirement-Institute/Digital-First-Specifications/blob/main/CODE_OF_CONDUCT.md)
