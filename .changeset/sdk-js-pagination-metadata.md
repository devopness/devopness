---
"@devopness/sdk-js": patch
---

`pageCount` is deprecated in favor of `pagination.pageCount`. Its value and behavior are unchanged, so no code changes are required.

List responses now tell you which page you just read, how many pages exist, and whether more items follow. Callers building list UIs or agents can keep advancing while `pagination.hasMoreItems` is true instead of parsing the `Link` header themselves. `perPage` is the requested `per_page` and is `null` when the request did not set one; a response without a `Link` header reports page 1 of 1 with `hasMoreItems: false`.

```ts
const response = await devopness.applications.listEnvironmentApplications(2, 1, 15);

response.pagination; // { currentPage: 1, perPage: 15, pageCount: 5, hasMoreItems: true }
```
