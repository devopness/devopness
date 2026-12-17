---
"@devopness/sdk-python": patch
---

`page_count` is deprecated in favor of `pagination.page_count`. Its value and behavior are unchanged, so no code changes are required.

List responses now tell you which page you just read, how many pages exist, and whether more items follow. Callers building list UIs or agents can keep advancing while `pagination.has_more_items` is true instead of parsing the `Link` header themselves. `per_page` is the requested `per_page` and is `None` when the request did not set one; a response without a `Link` header reports page 1 of 1 with `has_more_items=False`.

```py
response = devopness.applications.list_environment_applications(2, page=1, per_page=15)

response.pagination  # Pagination(current_page=1, per_page=15, page_count=5, has_more_items=True)
```
