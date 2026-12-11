---
"@devopness/sdk-python": patch
---

API responses now expose `pagination` metadata (`current_page`, `per_page`, `page_count`, `has_more_items`) next to `data`, so callers can tell which page they just read and whether more items exist without parsing the `Link` header themselves. The existing `page_count` field is unchanged and now deprecated in favor of `pagination.page_count`.

```py
response = devopness.applications.list_applications()

response.pagination  # Pagination(current_page=1, per_page=15, page_count=5, has_more_items=True)
```
