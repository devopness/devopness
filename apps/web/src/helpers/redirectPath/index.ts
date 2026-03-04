import { setCookie } from 'src/helpers/cookie'

export const isDefaultRedirectRoute = (currentPath: string) => {
  const defaultRoutes = [
    '/signin',
    '/signup',
    '/organizations',
    '/organizations/',
  ]

  return (
    defaultRoutes.includes(currentPath) ||
    /^\/@[^/]+\/organizations\/?$/.test(currentPath)
  )
}

/**
 * Saves the current path in a cookie to redirect users back after a successful sign-in,
 * preventing infinite redirect loops.
 */
export const setRedirectPathCookie = (currentPath: string) => {
  /**
   * We only update currentPath if the route being visited is not the
   * default landing page for logged in users.
   *
   * Reason:
   * Currently the web app usually redirects user from the last visited
   * route to `@{url_slug}/organizations` and only after that the user is logged out.
   *
   * To prevent replace the `redirect_path` cookie that keeps the
   * path of the actual last page visited by users before log out, we
   * ignore the default route here.
   */
  const isDefaultRoute = isDefaultRedirectRoute(currentPath)

  /**
   * Prevents sensitive data (e.g. session token in `__clerk_handshake`)
   * from being exposed in the `redirect_path` cookie
   */
  const containsClerkHandshake = currentPath.includes('__clerk_handshake')

  if (!isDefaultRoute && !containsClerkHandshake) {
    setCookie('redirect_path', currentPath, 1)
  }
}
