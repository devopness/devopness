# Storybook Router Mocks

This directory contains mock implementations of router modules to enable component isolation in Storybook.

## Why We Need These Mocks

Storybook renders components in isolation, outside the normal application context. Some components in this codebase import and use routing functionality from:

- **Next.js App Router** (`next/navigation`, `next/link`)

These routing libraries require a Router Provider context to function. Without it, components would fail with runtime errors like:

```
useRouter() may be used only in the context of a <Router> component
```

Rather than wrap every story with router providers (which adds complexity and reduces isolation), we use Vite's module aliasing to redirect router imports to these mock implementations.

## Mock Files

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
    'next/navigation': path.resolve(__dirname, './mocks/next-navigation.ts'),
    'next/link': path.resolve(__dirname, './mocks/next-link.tsx'),
  },
}
```

When Vite bundles a component that imports from these modules, it resolves to our mocks instead of the real packages.

## Future: How to Remove These Mocks

The long-term goal is to eliminate these mocks by refactoring components to be router-agnostic via dependency injection:

### Dependency Injection Pattern

**Current (tightly coupled):**

```typescript
import { useRouter } from 'next/navigation'

const MyComponent = () => {
  const router = useRouter()

  const handleClick = () => {
    router.push('/some-path')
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
    onNavigate?.('/some-path')
  }

  return <button onClick={handleClick}>Go</button>
}
```

### Migration Checklist

To completely remove these mocks:

- [ ] Refactor components to use dependency injection
  - [ ] Identify all components importing router hooks
  - [ ] Add navigation handler props to component interfaces
  - [ ] Update stories to provide mock navigation handlers
  - [ ] Update parent components to pass real navigation handlers
- [ ] Remove mocks
  - [ ] Delete `next-navigation.ts` and `next-link.tsx` (after DI refactor)
  - [ ] Remove alias configuration from `.storybook/main.ts`
- [ ] Verify all stories work without mocks
  - [ ] Run `bun run storybook` and test all 28+ stories
  - [ ] Run `bun run storybook-static-build` and verify static build

## Finding Components That Use Mocks

To find components that depend on router mocks:

```bash
# Find next/navigation imports
grep -r "from 'next/navigation'" src/

# Find next/link imports
grep -r "from 'next/link'" src/
```

## References

- [TanStack Router Guide](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts)
- [Storybook Component Story Format (CSF)](https://storybook.js.org/docs/react/api/csf)
- [Vite Module Resolution](https://vite.dev/guide/dep-pre-bundling.html)
