---
"@devopness/sdk-js": patch
"@devopness/sdk-python": patch
---

### Create hooks with a custom secret

- Incoming hook creation can now accept `secret` instead of always letting Devopness generate one.
- Example: create a hook with `secret: "my-signing-secret"` when you already manage the secret outside Devopness.

### Control signature prefix handling

- Incoming hooks can now define whether the signature header includes the algorithm prefix through `secret_signature_has_algorithm_prefix`.
- Example: set it to `true` when the provider sends signatures like `sha256=<hex>`, or `false` when the header contains only the raw hex value.

### Update hook secrets without recreating the hook

- Existing incoming hooks can now replace their signing secret through `secret`.
- Existing incoming hooks can also update `secret_signature_has_algorithm_prefix` without creating a new hook.
