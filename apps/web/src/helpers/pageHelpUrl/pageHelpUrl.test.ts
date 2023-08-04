import path from 'path'

import { urlResolve, buildHelpLinkFromUrl } from '.'

const DOCS_HOMEPAGE = urlResolve(process.env.SITE_URL, '/docs')

const routeVariations = [
  {
    route: '/404',
    expectedUrl: DOCS_HOMEPAGE,
  },
  {
    route: '/sign-in',
    expectedUrl: DOCS_HOMEPAGE,
  },
  {
    route: '/sign-up',
    expectedUrl: DOCS_HOMEPAGE,
  },
  {
    route: '/actions',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('actions', 'list-actions')
    ),
  },
  {
    route: '/projects/123/environments/123/applications/actions',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('actions', 'list-actions')
    ),
  },
  {
    route: '/actions/456',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('actions', 'view-action')),
  },
  {
    route: '/projects',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('projects', 'list-projects')
    ),
  },
  {
    route: '/projects/add',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('projects', 'add-project')
    ),
  },
  {
    route: '/projects/123',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('projects', 'view-project')
    ),
  },
  {
    route: '/projects/123/edit',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('projects', 'edit-project')
    ),
  },
  {
    route: '/projects/123/roles',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('roles', 'list-roles')),
  },
  {
    route: '/projects/123/roles/add',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('roles', 'add-role')),
  },
  {
    route: '/projects/123/roles/123',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('roles', 'view-role')),
  },
  {
    route: '/projects/123/roles/123/edit',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('roles', 'edit-role')),
  },
  {
    route: '/projects/123/roles/123/remove',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('roles', 'remove-role')),
  },
  {
    route: '/projects/123/teams',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('teams', 'list-teams')),
  },
  {
    route: '/projects/101/teams/add',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('teams', 'add-team')),
  },
  {
    route: '/projects/1/teams/2/members',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('teams', 'members', 'list-members')
    ),
  },
  {
    route: '/projects/1/teams/2/members/invitations',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('teams', 'members', 'invitations', 'list-invitations')
    ),
  },
  {
    route: '/projects/1793/environments/archived',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('environments', 'list-environments')
    ),
  },
  {
    route: '/projects/1793/environments/3396/archive',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('environments', 'archive-environment')
    ),
  },
  {
    route: '/projects/1793/environments/3769/unarchive',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('environments', 'unarchive-environment')
    ),
  },
  {
    route: '/projects/1793/environments/3396/team-memberships/2000/remove',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('team-memberships', 'remove-team-membership')
    ),
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('pipelines', 'steps', 'list-steps')
    ),
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps/add',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('pipelines', 'steps', 'add-step')
    ),
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('linked-resources', 'list-linked-resources')
    ),
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources/link',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('linked-resources', 'add-linked-resource')
    ),
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources/unlink',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('linked-resources', 'remove-linked-resource')
    ),
  },
  {
    route: '/projects/239/environments/490/servers/add',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('servers', 'add-server')),
  },
  {
    route: '/projects/1/environments/2/daemons/3/edit',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('daemons', 'edit-daemon')),
  },
  {
    route: '/projects/2/environments/2/applications/55/files',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('files', 'list-files')),
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('files', 'view-file')),
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60/edit',
    expectedUrl: urlResolve(DOCS_HOMEPAGE, path.join('files', 'edit-file')),
  },
  {
    route: '/profile/teams/invitations',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'teams', 'invitations', 'list-invitations')
    ),
  },
  {
    route: '/profile/credentials',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'credentials', 'list-credentials')
    ),
  },
  {
    route: '/profile/credentials/add',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'credentials', 'add-credential')
    ),
  },
  {
    route: '/profile/credentials/123',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'credentials', 'view-credential')
    ),
  },
  {
    route: '/profile/credentials/123/edit',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'credentials', 'edit-credential')
    ),
  },
  {
    route: '/profile/credentials/123/remove',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'credentials', 'remove-credential')
    ),
  },
  {
    route: '/profile/subscriptions',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'subscriptions', 'list-subscriptions')
    ),
  },
  {
    route: '/profile/subscriptions/123',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'subscriptions', 'view-subscription')
    ),
  },
  {
    route: '/profile/subscriptions/add',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'subscriptions', 'add-subscription')
    ),
  },
  {
    route: '/profile/subscriptions/123/edit',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'subscriptions', 'edit-subscription')
    ),
  },
  {
    route: '/profile/subscriptions/123/remove',
    expectedUrl: urlResolve(
      DOCS_HOMEPAGE,
      path.join('users', 'subscriptions', 'remove-subscription')
    ),
  },
]

describe('Page Title Helper', () => {
  it('Should return default url if no route provided', () => {
    const title = buildHelpLinkFromUrl('')

    expect(title).toEqual(DOCS_HOMEPAGE)
  })

  routeVariations.forEach((data) =>
    it(`Should be compatible with route ${data.route}`, () => {
      const title = buildHelpLinkFromUrl(data.route)
      expect(title).toEqual(data.expectedUrl)
    })
  )
})
