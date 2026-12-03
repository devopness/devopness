---
"@devopness/sdk-js": patch
"@devopness/sdk-python": patch
---

Added support for webhook trigger condition operators.

Incoming webhook trigger conditions can now express comparison modes beyond exact equality,
including `equals`, `contains`, and `not_contains`.

This unlocks richer webhook filtering for array-like payloads and makes it possible to keep
more of the trigger logic in the webhook layer instead of deferring it to application code.

With this update, webhook conditions can now cover cases such as:
- matching a field exactly,
- checking whether an array field contains a value,
- rejecting events when a value is already present.
