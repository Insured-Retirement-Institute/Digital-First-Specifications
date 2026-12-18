# Shared Component Versioning

<!-- Modified by Cursor -->

How shared OpenAPI fragments under `docs/specs/shared/` are versioned and how specs adopt new versions.

## Principles

1. **Version is in the filename** — e.g. `PolicyNumber_v1.yaml` or `PolicyNumber_v2.yaml`.
2. **Specs move independently** — one API can stay on `_v1` while another adopts `_v2`.
3. **Never make breaking edits to a published `_vN` file** — add `_v{N+1}` and migrate specs one at a time.
4. **Non-breaking edits to `_v1` are allowed** (optional fields, relaxed constraints).
5. **OpenAPI component keys stay stable** — only the shared file suffix changes.

## Src `$ref`

```yaml
components:
  parameters:
    PolicyNumber:
      $ref: '${SHARED_SPECS_BASE}/PolicyNumber_v1.yaml#/components/parameters/PolicyNumber'
```

`${SHARED_SPECS_BASE}` controls where fragments load from (local `../shared` by default). It does not select the version — the filename does.

## Breaking vs non-breaking

| Change | Action |
|--------|--------|
| Add optional property | Edit `_v1` in place |
| One spec needs a different enum list | Prefer a dedicated `_v2` or keep inline until governance decides |
| Rename/remove field, tighter required/pattern | Create `_v2`; migrate specs individually |

Conflict register: [`SHARED-COMPONENT-DECISIONS.md`](SHARED-COMPONENT-DECISIONS.md).
