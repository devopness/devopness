import { SdkModels } from '@devopness/sdk-js'

import { generateActionBreadcrumbs, getActionContext } from './action'

const navigate = jest.fn()

const baseOrganization = {
  id: 1,
  name: 'Acme Org',
  url_slug: 'acme',
}

const baseProject = {
  id: 3,
  name: 'My Project',
}

const baseEnvironment = {
  id: 7,
  name: 'Production',
}

function buildAction(
  overrides: Partial<SdkModels.Action> = {}
): SdkModels.Action {
  return {
    id: 42068,
    type: SdkModels.ActionType.GetStatus,
    organization: baseOrganization,
    project: baseProject,
    environment: baseEnvironment,
    resource: {
      id: 9,
      type: 'server',
      type_human_readable: 'Server',
      data: { name: 'web-01' },
    },
    ...overrides,
  } as SdkModels.Action
}

describe('getActionContext', () => {
  it('returns organization when action is undefined', () => {
    expect(getActionContext(undefined)).toBe('organization')
  })

  it('forces organization scope for credential actions', () => {
    const action = buildAction({
      resource: {
        id: 1,
        type: 'credential',
        type_human_readable: 'Credential',
      } as SdkModels.ActionResource,
    })

    expect(getActionContext(action)).toBe('organization')
  })

  it('keeps credential actions organization-scoped when API still returns project/environment', () => {
    expect(
      getActionContext(
        buildAction({
          resource: {
            id: 1,
            type: 'credential',
            type_human_readable: 'Credential',
          } as SdkModels.ActionResource,
          project: baseProject as SdkModels.Action['project'],
          environment: baseEnvironment as SdkModels.Action['environment'],
        })
      )
    ).toBe('organization')
  })

  it('returns environment when project and environment are present', () => {
    expect(getActionContext(buildAction())).toBe('environment')
  })

  it('returns project when only project is present', () => {
    expect(
      getActionContext(
        buildAction({
          environment: undefined,
        })
      )
    ).toBe('project')
  })

  it('returns organization when project and environment are absent', () => {
    expect(
      getActionContext(
        buildAction({
          project: undefined,
          environment: undefined,
          resource: {
            id: 1,
            type: 'team',
            type_human_readable: 'Team',
          } as unknown as SdkModels.ActionResource,
        })
      )
    ).toBe('organization')
  })
})

describe('generateActionBreadcrumbs', () => {
  it('returns no crumbs when action is undefined', () => {
    expect(generateActionBreadcrumbs(undefined, navigate)).toEqual([])
  })

  it('omits organization crumb for organization-scoped credential actions', () => {
    const action = buildAction({
      project: undefined,
      environment: undefined,
      resource: {
        id: 1,
        type: 'credential',
        type_human_readable: 'Credential',
      } as SdkModels.ActionResource,
    })

    const crumbs = generateActionBreadcrumbs(action, navigate)

    expect(crumbs).toHaveLength(1)
    expect(crumbs[0].label).toBe('Credentials')
    expect(crumbs.map((crumb) => crumb.label)).not.toContain('Acme Org')
  })

  it('returns project, environment, and resource crumbs for environment-scoped actions', () => {
    const crumbs = generateActionBreadcrumbs(buildAction(), navigate)

    expect(crumbs.map((crumb) => crumb.label)).toEqual([
      'My Project',
      'Production',
      'Servers',
    ])
  })

  it('returns project and resource crumbs for project-scoped actions', () => {
    const crumbs = generateActionBreadcrumbs(
      buildAction({ environment: undefined }),
      navigate
    )

    expect(crumbs.map((crumb) => crumb.label)).toEqual([
      'My Project',
      'Servers',
    ])
  })
})
