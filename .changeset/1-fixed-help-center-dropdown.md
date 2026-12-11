---
"@devopness/ui-react": patch
---

Replace the help center popup with a dropdown menu in the SubMenu component.

Users will see a redesigned help center dropdown with documentation, changelog, GitHub Discussions, and Discord Community links organized as clickable options with icons and tooltips.

Migration: The previous implementation used `linkProps`, `badge`, and separate tooltip rendering. The new implementation uses a unified `HelpOption` type with `label`, `url`, `icon`, and `tooltip` fields. The `NavigationLink` component now always uses `_blank` target with `noopener noreferrer`.
