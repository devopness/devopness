/*
 * List of legacy routes still tied to the old React/reach-router code.
 * These paths are migrated to Next.js but navigation to/from them must use
 * the Next.js client router (useRouter from 'next/navigation') because the
 * existing breadcrumb hook (getSharedBreadcrumbs) generates dynamic crumbs
 * based on the legacy routing.
 *
 * TODO: This file is temporary. Remove it and update breadcrumb/navigation
 * logic to use Next.js routing once the webapp is fully migrated.
 */
const migratedPaths = [
  '/profile/billing/',
  '/profile/billing/plans/',
  '/profile/personal-access-tokens/',
  '/profile/personal-access-tokens/add',
  '/profile/personal-access-tokens/[0-9a-fA-F-]+/revoke[/]?$',
  '/profile/teams/invitations/',
]

export { migratedPaths }
