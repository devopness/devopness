# Breadcrumb Hooks

All breadcrumb logic is now centralized in **`src/hooks/breadcrumb/`**.
Each resource has its own dedicated hook, which makes the codebase modular and avoids duplicate requests.

**Example structure:**

```
src/hooks/breadcrumb/
├─ action.ts
├─ deployment.ts
└─ ...
```

### Example hook

```ts
const getProjectBreadcrumb = () => ({
  regex: '/projects[/]?$',
  meta: {
    breadcrumbsStyle,
    breadcrumbs: [],
  },
})

export const useProjectBreadcrumb = () => {
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const routeOptions = getProjectBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (currentOptions) {
      setBreadcrumb({ ...currentOptions, path: location.pathname })
    }
  }, [
    location,
  ])
}
```

### Regex

Breadcrumbs are defined through **regex-based route matching**.
Each entry specifies a `regex` that determines in which route the breadcrumb should be rendered, along with its `meta` configuration (style, labels, subcrumbs, and optional buttons).

#### Example

```ts
{
  regex: '/projects[/]?$',
  meta: {
    breadcrumbsStyle,
    breadcrumbs: [],
  },
},
{
  regex: '/projects/add[/]?$',
  meta: {
    breadcrumbsStyle,
    breadcrumbs: [],
    subcrumbs: [],
    submenuButtons: [],
  },
}
```

In this case:

- `/projects` will render a simple breadcrumb (empty in this example).
- `/projects/add` will render breadcrumbs plus subcrumbs and buttons.

The **`regex` is essential**, since it defines exactly which route triggers the breadcrumb configuration.

---

### Registering breadcrumbs

All breadcrumb hooks must be called in **`src/hooks/useBreadcrumbGeneration`** to be loaded on the application:

```ts
const useBreadcrumbGeneration = () => {
  const params = useParams()
  useProjectBreadcrumb(params || {})
  useDeploymentBreadcrumb(params || {})
  return null
}
```

### Complex breadcrumbs

When breadcrumbs depend on extra data, fetch it with SWR inside the hook:

```ts
export const useDeploymentBreadcrumb = () => {
  const { profile } = useProfile()
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (profile) {
      const routeOptions = getDeploymentBreadcrumb(profile)
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
    }
  }, [
    profile,
  ])
  return null
}
```

```
📌 Standard:

- One hook per resource in `src/hooks/breadcrumb/`.
- `useBreadcrumbGeneration` initializes them all.
- Keep hooks small and resource-specific.
```
