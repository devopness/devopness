---
"@devopness/ui-react": patch
---

Make `Cover` fill the width of its parent so its background and content reach both edges of the column instead of shrinking to the width of a narrower child image. This removes the white strip beside the cover on the sign-up legal consent page and the matching sign-in page. If a narrower cover was intended, constrain the parent width instead of relying on shrink-to-fit sizing.
