# src/components

Devopness UI Components that will be migrated over to open source repository [devopness/devopness](https://github.com/devopness/devopness)

## Migration Guide Summary

Using private components, the web app contributors have managed so far to keep under control a growing backlog of features and bugs; but we decided to open source our component library as an opportunity to interact with front-end developers in our community and allow the following:

1. Candidates applying for positions in our front-end team have real interactions with our team in CI/CD and PR reviews
1. External developers submit code to our repo and directly contribute to the evolution of the componentes used in the web app
1. Contributors publicly view our component gallery, via Storybook
1. Viewers of PRs from our open source repo see, in practice, PR checks and commit statuses being updated by Devopness outgoing webhooks
1. Developers use Devopness components in their own web/react applications

## FAQ - Frequently Asked Questions

### What is inside `src/app/components/core` and `src/components`?

[`src/app/components/core`](../app/components/core) includes deprecated components written in JavaScript; the only component currently in use in the web app is [`<Loader />`](../app/components/core/Loader/index.js), that will be migrated over to the open source repository[^1], the remaining components will be deleted[^2].

[`src/components`](.) includes components that will be migrated over to the open source repository.

[^1]: https://devopness.atlassian.net/browse/DVN-16540
[^2]: https://devopness.atlassian.net/browse/DVN-16538

### How to add new components to web app?

New contributions to Devopness Component library should be made to package [@devopness/ui-react](https://www.npmjs.com/package/@devopness/ui-react) available at [devopness/devopness](https://github.com/devopness/devopness)

### Found a bug on a component, what's next?

1. Migrate the component to the open source repository, if not available there already
1. In case of a low priority bug:
    1. [Open a new issue/bug report](https://github.com/devopness/devopness/issues/new/choose) using the labels `good-first-issue`[^3] and `scope: ux/ui` on [devopness/devopness](https://github.com/devopness/devopness)
    1. Involve the community in finding a solution 🧑‍💻 👥
1. In case of a high priority bug:
    1. [Open a new Jira Issue](https://devopness.atlassian.net/secure/CreateIssue.jspa?pid=10004&issuetype=10025)
    1. Open a Pull Request with the solution and tests

[^3]: https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/encouraging-helpful-contributions-to-your-project-with-labels

### How to migrate components from web app to [@devopness/ui-react](https://www.npmjs.com/package/@devopness/ui-react)?

1. Add component to package [@devopness/ui-react](https://www.npmjs.com/package/@devopness/ui-react)
    1. Follow contributting guidelines of [devopness/devopness](https://github.com/devopness/devopness)
1. Involve the community to review and approve your PR
    1. After the PR is merged, a new version of [@devopness/ui-react](https://www.npmjs.com/package/@devopness/ui-react) will be published to npm registry
1. Post update in #announcement channel on Slack
    1. Follow the template available at [[TEMPLATE] Changelog Announcement](https://devopness.slab.com/posts/template-changelog-announcement-nnekiy9b)
1. Update [Production Storybook instance](https://dogfood-app.devopness.com/projects/25/environments/78/applications/159) to the latest version
1. Update web app dependency [@devopness/ui-react](https://www.npmjs.com/package/@devopness/ui-react) to the latest version
1. Remove local component code and use the open source version, keeping imports to avoid breaking existing code
1. Update ESLint rule [no-restricted-imports](https://eslint.org/docs/latest/rules/no-restricted-imports#group) group option to include path to recently migrated component, to deprecate import through `"src/components/<component_name>"`
1. Replace imports from `"src/components"` to `"@devopness/ui-react"` in files using deprecated imports [4]
1. After all imports are updated, remove `src/components/<component_name>/index.ts` file


[4] You can use ESLint to check all files that use deprecated imports

```bash
$ yarn check:eslint src 2>/dev/null | grep -E "no-restricted-imports" -B 1
/devopness-web-app/src/components/SubMenu/SubMenu.stories.tsx
  4:1  warning  'src/components/Button' import is restricted from being used by a pattern. Please use @devopness/ui-react instead  no-restricted-imports
--
/devopness-web-app/src/components/Table/Table.stories.tsx
  13:1  warning  'src/components/Button' import is restricted from being used by a pattern. Please use @devopness/ui-react instead  no-restricted-imports
--
/devopness-web-app/src/hooks/notification/notification.stories.tsx
   7:1   warning  'src/components/Button' import is restricted from being used by a pattern. Please use @devopness/ui-react instead  no-restricted-imports
```

### How to use/import new components from [@devopness/ui-react](https://www.npmjs.com/package/@devopness/ui-react)?

New components should be imported directly from the package [@devopness/ui-react](https://www.npmjs.com/package/@devopness/ui-react), as the example below:

```ts
import { Button } from '@devopness/ui-react'
```
