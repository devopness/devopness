---
"@devopness/sdk-js": patch
---

Validation errors in `ErrorResponseData.errors` and `ApiError.errors` now use `Record<string, string[]>` instead of `Array<Record<string, string>>`, matching the API's field-to-messages map. SDK consumers should replace array traversal with field access, for example `error.errors?.email` returns `["Taken"]` for an email validation error. Update any error fixtures and type annotations to use objects whose values are message arrays.
