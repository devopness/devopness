---
"@devopness/ui-react": patch
---

Add `enableTouch` to `Tooltip` so a disabled control can explain why it is unusable on touch screens, where hover never fires.

```tsx
<Tooltip title="Requires server:run_command." enableTouch>
  <button disabled>Retry</button>
</Tooltip>
```
