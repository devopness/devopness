# Storybook Router Mocks

This directory contains mock implementations of router modules to enable component isolation in Storybook.

## Why We Need These Mocks

Storybook renders components in isolation, outside the normal application context. Many components in this codebase import and use routing functionality from:

- **Next.js App Router** (`next/navigation`, `next/link`)
- **Reach Router** (`@reach/router`)

These routing libraries require a Router Provider context to function. Without it, components would fail with runtime errors like:

```
useRouter() may be used only in the context of a <Router> component
```

Rather than wrap every story with router providers (which adds complexity and reduces isolation), we use Vite's module aliasing to redirect router imports to these mock implementations.

## Mock Files

### `reach-router.tsx`

Mocks the legacy `@reach/router` library used throughout the codebase during the migration from Reach Router to Next.js App Router.

**Exports:**

- `Link` - Renders as `<a>` with click prevention and console logging
- `navigate()` - Logs navigation attempts to console
- `useLocation()` - Returns static mock location
- `useNavigate()` - Returns mock navigate function
- `useParams()`, `useMatch()` - Return empty/null values
- `Router`, `Redirect`, `Match` - Minimal implementations

**Components using this:**

- `NavigationLink` (src/components/NavigationLink/styled.ts)
- `SubMenu` (src/components/SubMenu/index.tsx)
- Various legacy page components

### `next-navigation.ts`

Mocks Next.js App Router navigation hooks.

**Exports:**

- `useRouter()` - Returns mock router with push/replace/back/forward/refresh methods
- `usePathname()` - Returns static path `/storybook-mock-path`
- `useSearchParams()` - Returns empty URLSearchParams
- `useParams()` - Returns empty object
- `redirect()`, `permanentRedirect()`, `notFound()` - Console-logging functions

**Components using this:**

- Components migrated to Next.js App Router
- Profile pages (billing, tokens, team invitations)

### `next-link.tsx`

Mocks Next.js `Link` component.

**Exports:**

- `Link` - Renders as `<a>` with click prevention and console logging
- Supports all Next.js Link props (href, as, replace, scroll, prefetch, etc.)

**Components using this:**

- Components using Next.js Link for navigation

## How It Works

In `.storybook/main.ts`, the `viteFinal` configuration adds module aliases:

```typescript
resolve: {
  alias: {
    '@reach/router': path.resolve(__dirname, './mocks/reach-router.tsx'),
    'next/navigation': path.resolve(__dirname, './mocks/next-navigation.ts'),
    'next/link': path.resolve(__dirname, './mocks/next-link.tsx'),
  },
}
```

When Vite bundles a component that imports from these modules, it resolves to our mocks instead of the real packages.

## Future: How to Remove These Mocks

The long-term goal is to eliminate these mocks by refactoring components to be router-agnostic. This requires two architectural changes:

### 1. Dependency Injection Pattern

**Current (tightly coupled):**

```typescript
import { useNavigate } from '@reach/router'

const MyComponent = () => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/some-path')
  }

  return <button onClick={handleClick}>Go</button>
}
```

**Future (loosely coupled):**

```typescript
interface MyComponentProps {
  onNavigate?: (path: string) => void
}

const MyComponent = ({ onNavigate }: MyComponentProps) => {
  const handleClick = () => {
    onNavigate?.(path: string)('/some-path')
  }

  return <button onClick={handleClick}>Go</button>
}
```

**Storybook story:**

```typescript
export const Default: Story = {
  args: {
    onNavigate: (path) => console.log('Navigate to:', path),
  },
}
```

### 2. Complete Router Migration

The app is currently in a hybrid state with both Reach Router (legacy) and Next.js App Router (new). Once the full migration to Next.js App Router is complete:

1. Remove all `@reach/router` imports and dependencies
2. Delete `reach-router.tsx` mock
3. Update remaining components to use dependency injection
4. Eventually remove `next-navigation.ts` and `next-link.tsx` mocks as components become router-agnostic

### Migration Checklist

To completely remove these mocks:

- [ ] Complete migration from Reach Router to Next.js App Router
  - [ ] Migrate all pages in `/src/pages` to `/src/app`
  - [ ] Update `constants/routes.ts` to use Next.js routing
  - [ ] Remove `@reach/router` dependency from package.json
- [ ] Refactor components to use dependency injection
  - [ ] Identify all components importing router hooks
  - [ ] Add navigation handler props to component interfaces
  - [ ] Update stories to provide mock navigation handlers
  - [ ] Update parent components to pass real navigation handlers
- [ ] Remove mocks
  - [ ] Delete `reach-router.tsx` (after Reach Router removal)
  - [ ] Delete `next-navigation.ts` and `next-link.tsx` (after DI refactor)
  - [ ] Remove alias configuration from `.storybook/main.ts`
- [ ] Verify all stories work without mocks
  - [ ] Run `bun run storybook` and test all 28+ stories
  - [ ] Run `bun run storybook-static-build` and verify static build

## Finding Components That Use Mocks

To find components that depend on router mocks:

```bash
# Find @reach/router imports
grep -r "from '@reach/router'" src/

# Find next/navigation imports
grep -r "from 'next/navigation'" src/

# Find next/link imports
grep -r "from 'next/link'" src/
```

## References

- [Next.js App Router Migration Guide](https://nextjs.org/docs/app/building-your-application/upgrading/app-router-migration)
- [Storybook Component Story Format (CSF)](https://storybook.js.org/docs/react/api/csf)
- [Vite Module Resolution](https://vite.dev/guide/dep-pre-bundling.html)
