---
"@devopness/ui-react": patch
---

Users on phones and tablets can now tap a disabled control to read its `Tooltip` message, which hover cannot show on touch screens. Set `enableTouch` to opt in; existing tooltips are unchanged because it defaults to `false`. When enabled, the message opens immediately on `touchStart` and closes four seconds after `touchEnd`.

```tsx
<Tooltip title="Required permission missing" enableTouch>
  <button disabled>Disabled action</button>
</Tooltip>
```
