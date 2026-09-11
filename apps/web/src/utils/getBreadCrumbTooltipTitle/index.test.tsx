import getBreadCrumbTooltipTitle from '.'

interface CrumbTestCase {
  pathname: string
  expectedCrumbs: { label: string; tooltip: string }[]
}

const testCases: CrumbTestCase[] = [
  {
    pathname: '/organizations',
    expectedCrumbs: [
      {
        label: 'Organizations',
        tooltip: 'All Organizations',
      },
    ],
  },
  {
    pathname: '/@devopness-workspace',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
    ],
  },
  {
    pathname: '/@devopness-workspace/teams',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Teams',
        tooltip: 'All Teams',
      },
    ],
  },
  {
    pathname: '/@devopness-workspace/teams/854',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Teams',
        tooltip: 'All Teams',
      },
    ],
  },
  {
    pathname: '/profile/billing',
    expectedCrumbs: [
      {
        label: 'John Duo',
        tooltip: 'User: John Duo',
      },
      {
        label: 'Billing',
        tooltip: 'Billing',
      },
    ],
  },
  {
    pathname: '/profile/personal-access-tokens',
    expectedCrumbs: [
      {
        label: 'John Duo',
        tooltip: 'User: John Duo',
      },
      {
        label: 'Personal Access Tokens',
        tooltip: 'All Personal Access Tokens',
      },
    ],
  },
  {
    pathname: '/projects',
    expectedCrumbs: [
      {
        label: 'Projects',
        tooltip: 'All Projects',
      },
    ],
  },
  {
    pathname: '/projects/123',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Mega Corp',
        tooltip: 'Project: Mega Corp',
      },
    ],
  },
  {
    pathname: '/projects/123/environments',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Mega Corp',
        tooltip: 'Project: Mega Corp',
      },
      {
        label: 'Environments',
        tooltip: 'All Environments',
      },
    ],
  },
  {
    pathname: '/projects/123/environments/456',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Mega Corp',
        tooltip: 'Project: Mega Corp',
      },
      {
        label: 'Production',
        tooltip: 'Environment: Production',
      },
    ],
  },
  {
    pathname: '/projects/123/environments/456/applications',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Mega Corp',
        tooltip: 'Project: Mega Corp',
      },
      {
        label: 'Production',
        tooltip: 'Environment: Production',
      },
      {
        label: 'Applications',
        tooltip: 'All Applications',
      },
    ],
  },
  {
    pathname: '/projects/123/environments/456/applications/789',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Mega Corp',
        tooltip: 'Project: Mega Corp',
      },
      {
        label: 'Production',
        tooltip: 'Environment: Production',
      },
      {
        label: 'Applications',
        tooltip: 'All Applications',
      },
    ],
  },
  {
    pathname: '/actions/40954',
    expectedCrumbs: [
      {
        label: 'Devopness Workspace',
        tooltip: 'Organization: Devopness Workspace',
      },
      {
        label: 'Mega Corp',
        tooltip: 'Project: Mega Corp',
      },
      {
        label: 'Production',
        tooltip: 'Environment: Production',
      },
      {
        label: 'Credentials',
        tooltip: 'All Credentials',
      },
    ],
  },
]

describe('getBreadCrumbTooltipTitle', () => {
  testCases.forEach((testCase) => {
    it(`should show correct tooltips for ${testCase.pathname}`, () => {
      const { pathname, expectedCrumbs } = testCase

      expectedCrumbs.forEach((crumb, index) => {
        const crumbIndex = index + 1

        expect(
          getBreadCrumbTooltipTitle(crumb.label, crumbIndex, pathname)
        ).toBe(crumb.tooltip)
      })
    })
  })
})
