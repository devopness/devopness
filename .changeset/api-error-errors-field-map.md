---
"@devopness/sdk-js": patch
---

`ApiError.errors` now holds one message list per field, so `error.errors.email` returns `["Taken"]` where it used to fail to type-check. Code that read `error.errors[0].email` should read `error.errors.email` instead.

```ts
try {
  await devopness.users.getUserMe();
} catch (error) {
  const messages = (error as SdkExceptions.ApiError<unknown>).errors?.email;
  console.log(messages?.[0]);
}
```
