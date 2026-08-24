/**
 * TanStack Router "splat" (catch-all) route.
 *
 * A file named `$.tsx` matches any unmatched path segments under its parent directory.
 * For example, this catches `/oauth/authorize/next`, `/oauth/authorize/foo/bar`, etc.
 *
 * This is recommended when a route should not have child paths — it prevents users
 * from seeing a blank page if they manually edit the URL or follow a malformed link.
 * Instead, they are redirected to the valid parent route which shows a helpful error message.
 *
 * @see https://tanstack.com/router/latest/docs/framework/react/guide/file-based-routing#splat-routes
 */
import { createFileRoute } from '@tanstack/react-router'
import { Redirect } from 'src/utils/router-redirect'

export const Route = createFileRoute('/oauth/authorize/$')({
  component: () => <Redirect to="/oauth/authorize" />,
})
