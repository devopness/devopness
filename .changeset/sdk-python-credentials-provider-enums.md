---
"@devopness/sdk-python": patch
---

`provider_code` and `provider_type` on `list_environment_credentials` and `list_organization_credentials` (sync and async) now take `CloudProviderCode`/`ProviderType` or their supported string values instead of arbitrary strings, so unsupported filters are caught by type checkers before the request is sent. Replace arbitrary strings with the matching enums or a supported literal such as `"aws"`.

```py
from devopness.models import CloudProviderCode, ProviderType

credentials = devopness.credentials.list_environment_credentials(
    environment_id,
    provider_code=CloudProviderCode.AWS,
    provider_type=ProviderType.CLOUD_PROVIDER,
)
```
