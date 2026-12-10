---
"@devopness/sdk-js": patch
---

API responses now expose `pagination` metadata (`currentPage`, `perPage`, `pageCount`, `hasMoreItems`) next to `data`, so callers can tell which page they just read and whether more items exist without parsing the `Link` header themselves. The existing `pageCount` field is unchanged and now deprecated in favor of `pagination.pageCount`.

```ts
const response = await devopness.applications.listApplications();

response.pagination; // { currentPage: 1, perPage: 15, pageCount: 5, hasMoreItems: true }
```
