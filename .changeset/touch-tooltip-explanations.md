---
"@devopness/ui-react": patch
---

Added `enableTouch` to `Tooltip` so disabled controls can explain why they are unavailable on touch screens, where hover never fires. The prop defaults to `false`, so existing tooltips are unchanged; when enabled, the message opens on tap and closes four seconds after the tap ends.

```tsx
<Tooltip title="Required permission missing" enableTouch>
  <button disabled>Disabled action</button>
</Tooltip>
```
