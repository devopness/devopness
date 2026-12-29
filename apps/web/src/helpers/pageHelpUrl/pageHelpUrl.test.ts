import { buildHelpLinkFromUrl } from '.'

const DOCS_HOMEPAGE = import.meta.env.VITE_DEVOPNESS_URL_DOCS

const routeVariations = [
  {
    route: '/404',
    expectedUrl: `${DOCS_HOMEPAGE}`,
  },
  {
    route: '/sign-in',
    expectedUrl: `${DOCS_HOMEPAGE}`,
  },
  {
    route: '/sign-up',
    expectedUrl: `${DOCS_HOMEPAGE}`,
  },
  {
    route: '/actions',
    expectedUrl: `${DOCS_HOMEPAGE}/actions/list-actions`,
  },
  {
    route: '/projects/123/environments/123/applications/actions',
    expectedUrl: `${DOCS_HOMEPAGE}/actions/list-actions`,
  },
  {
    route: '/actions/456',
    expectedUrl: `${DOCS_HOMEPAGE}/actions/view-action`,
  },
  {
    route: '/projects',
    expectedUrl: `${DOCS_HOMEPAGE}/projects/list-projects`,
  },
  {
    route: '/@myorg/projects/add',
    expectedUrl: `${DOCS_HOMEPAGE}/projects/add-project`,
  },
  {
    route: '/projects/123',
    expectedUrl: `${DOCS_HOMEPAGE}/projects/view-project`,
  },
  {
    route: '/projects/123/edit',
    expectedUrl: `${DOCS_HOMEPAGE}/projects/edit-project`,
  },
  {
    route: '/projects/123/roles',
    expectedUrl: `${DOCS_HOMEPAGE}/roles/list-roles`,
  },
  {
    route: '/projects/123/roles/add',
    expectedUrl: `${DOCS_HOMEPAGE}/roles/add-role`,
  },
  {
    route: '/projects/123/roles/123',
    expectedUrl: `${DOCS_HOMEPAGE}/roles/view-role`,
  },
  {
    route: '/projects/123/roles/123/edit',
    expectedUrl: `${DOCS_HOMEPAGE}/roles`,
  },
  {
    route: '/projects/123/roles/123/remove',
    expectedUrl: `${DOCS_HOMEPAGE}/roles`,
  },
  {
    route: '/projects/123/teams',
    expectedUrl: `${DOCS_HOMEPAGE}/teams/list-teams`,
  },
  {
    route: '/projects/101/teams/add',
    expectedUrl: `${DOCS_HOMEPAGE}/teams/add-team`,
  },
  {
    route: '/projects/1/teams/2/members',
    expectedUrl: `${DOCS_HOMEPAGE}/teams/members`,
  },
  {
    route: '/projects/1/teams/2/members/invitations',
    expectedUrl: `${DOCS_HOMEPAGE}/teams/members/invitations/list-invitations`,
  },
  {
    route: '/projects/1793/environments/archived',
    expectedUrl: `${DOCS_HOMEPAGE}/environments/list-environments`,
  },
  {
    route: '/projects/1793/environments/3396/archive',
    expectedUrl: `${DOCS_HOMEPAGE}/environments/archive-environment`,
  },
  {
    route: '/projects/1793/environments/3769/unarchive',
    expectedUrl: `${DOCS_HOMEPAGE}/environments/unarchive-environment`,
  },
  {
    route: '/projects/1793/environments/3396/team-memberships/2000/remove',
    expectedUrl: `${DOCS_HOMEPAGE}/team-memberships/remove-team-membership`,
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps',
    expectedUrl: `${DOCS_HOMEPAGE}/pipelines/steps`,
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps/add',
    expectedUrl: `${DOCS_HOMEPAGE}/pipelines/steps/add-step`,
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources',
    expectedUrl: `${DOCS_HOMEPAGE}/linked-resources/list-linked-resources`,
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources/link',
    expectedUrl: `${DOCS_HOMEPAGE}/linked-resources/add-linked-resource`,
  },
  {
    route:
      '/projects/123/environments/456/applications/789/linked-resources/servers/123/unlink',
    expectedUrl: `${DOCS_HOMEPAGE}/linked-resources/remove-linked-resource`,
  },
  {
    route: '/projects/239/environments/490/servers/add',
    expectedUrl: `${DOCS_HOMEPAGE}/servers/add-server`,
  },
  {
    route: '/projects/1/environments/2/daemons/3/edit',
    expectedUrl: `${DOCS_HOMEPAGE}/daemons/edit-daemon`,
  },
  {
    route: '/projects/2/environments/2/applications/55/files',
    expectedUrl: `${DOCS_HOMEPAGE}/files`,
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60',
    expectedUrl: `${DOCS_HOMEPAGE}/files/view-file`,
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60/edit',
    expectedUrl: `${DOCS_HOMEPAGE}/files/edit-file`,
  },
  {
    route: '/profile/teams/invitations',
    expectedUrl: `${DOCS_HOMEPAGE}/users/teams/invitations/list-invitations`,
  },
  {
    route: '/projects/2/environments/2/credentials',
    expectedUrl: `${DOCS_HOMEPAGE}/credentials/list-credentials`,
  },
  {
    route: '/projects/2/environments/2/credentials/add',
    expectedUrl: `${DOCS_HOMEPAGE}/credentials/add-credential`,
  },
  {
    route: '/projects/2/environments/2/credentials/123',
    expectedUrl: `${DOCS_HOMEPAGE}/credentials/view-credential`,
  },
  {
    route: '/projects/2/environments/2/credentials/123/edit',
    expectedUrl: `${DOCS_HOMEPAGE}/credentials/edit-credential`,
  },
  {
    route: '/projects/2/environments/2/credentials/123/remove',
    expectedUrl: `${DOCS_HOMEPAGE}/credentials/remove-credential`,
  },
  {
    route: '/profile/subscriptions',
    expectedUrl: `${DOCS_HOMEPAGE}/users/subscriptions`,
  },
  {
    route: '/profile/subscriptions/123',
    expectedUrl: `${DOCS_HOMEPAGE}/users/subscriptions`,
  },
  {
    route: '/profile/subscriptions/add',
    expectedUrl: `${DOCS_HOMEPAGE}/users/subscriptions`,
  },
  {
    route: '/profile/subscriptions/123/edit',
    expectedUrl: `${DOCS_HOMEPAGE}/users/subscriptions`,
  },
  {
    route: '/profile/subscriptions/123/remove',
    expectedUrl: `${DOCS_HOMEPAGE}/users/subscriptions`,
  },
  {
    route: '/profile/personal-access-tokens',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/personal-access-tokens/list-personal-access-tokens`,
  },
  {
    route: '/profile/personal-access-tokens/add',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/personal-access-tokens/add-personal-access-token`,
  },
  {
    route: '/profile/personal-access-tokens/123',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/personal-access-tokens/view-personal-access-token`,
  },
  {
    route: '/profile/personal-access-tokens/123/rotate',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/personal-access-tokens/rotate-personal-access-token`,
  },
  {
    route: '/profile/personal-access-tokens/123/revoke',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/personal-access-tokens/revoke-personal-access-token`,
  },
  {
    route: '/projects/123/environments/123/servers/123/connect',
    expectedUrl: `${DOCS_HOMEPAGE}/servers`,
  },
  {
    route: '/projects/123/api-tokens',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/project-api-tokens/list-project-api-tokens`,
  },
  {
    route: '/projects/123/api-tokens/add',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/project-api-tokens/add-project-api-token`,
  },
  {
    route: '/projects/123/api-tokens/123',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/project-api-tokens/view-project-api-token`,
  },
  {
    route: '/projects/123/api-tokens/123/rotate',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/project-api-tokens/rotate-project-api-token`,
  },
  {
    route: '/projects/123/api-tokens/123/revoke',
    expectedUrl: `${DOCS_HOMEPAGE}/api-tokens/project-api-tokens/revoke-project-api-token`,
  },
]

/**
 * Search params for embedding and theming the docs
 */
const SEARCH_PARAMS = '?docusaurus-data-embed&docusaurus-data-theme="light"'

describe('Page Title Helper', () => {
  it('Should return default url if no route provided', () => {
    const title = buildHelpLinkFromUrl('')

    expect(title).toEqual(`${DOCS_HOMEPAGE}/${SEARCH_PARAMS}`)
  })

  it.each(routeVariations)(
    'Should return default url if route is $route',
    ({ route, expectedUrl }) => {
      const title = buildHelpLinkFromUrl(route)
      expect(title).toEqual(`${expectedUrl}/${SEARCH_PARAMS}`)
    }
  )

  it.each(routeVariations)(
    'Should return default url if route is $route with trailing slash',
    ({ route, expectedUrl }) => {
      const title = buildHelpLinkFromUrl(`${route}/`)
      expect(title).toEqual(`${expectedUrl}/${SEARCH_PARAMS}`)
    }
  )
})

describe('Help link for a docs page that does not exist', () => {
  it('links a page that exists unchanged', () => {
    expect(
      buildHelpLinkFromUrl('/projects/1/environments/2/servers/3')
    ).toEqual(`${DOCS_HOMEPAGE}/servers/view-server/${SEARCH_PARAMS}`)
  })

  it.each([
    {
      route: '/projects/1/environments/2/servers/3/edit',
      expectedUrl: `${DOCS_HOMEPAGE}/servers`,
    },
    {
      route: '/projects/1/environments/2/cronjobs',
      expectedUrl: `${DOCS_HOMEPAGE}/cronjobs`,
    },
    {
      route: '/projects/1/teams/2/remove',
      expectedUrl: `${DOCS_HOMEPAGE}/teams`,
    },
  ])(
    'links the section page when the page for $route is missing',
    ({ route, expectedUrl }) => {
      expect(buildHelpLinkFromUrl(route)).toEqual(
        `${expectedUrl}/${SEARCH_PARAMS}`
      )
    }
  )

  it('keeps the built link when its section page is missing too', () => {
    expect(
      buildHelpLinkFromUrl('/projects/1/teams/2/members/invitations')
    ).toEqual(
      `${DOCS_HOMEPAGE}/teams/members/invitations/list-invitations/${SEARCH_PARAMS}`
    )
  })
})
