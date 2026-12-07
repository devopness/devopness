import { resolveCardContentProps } from '.'

describe('resolveCardContentProps', () => {
  const baseParams = {
    basePath: '/test',
    resourceType: 'application',
    resourceTypeLabelSingular: 'Application',
    resourceTypeLabelPlural: 'Applications',
    resources: [
      {
        id: 1,
        name: 'Resource 1',
      },
      {
        id: 2,
        name: 'Resource 2',
      },
    ],
    isLoadingResources: false,
    isLoadingPermissions: false,
    isError: false,
    isUserAllowedTo: () => true,
  }

  it('maps resources to ResourceItemData with a joined url', () => {
    const result = resolveCardContentProps(baseParams)

    expect(result.resources).toEqual([
      {
        id: 1,
        name: 'Resource 1',
        url: '/test/1',
      },
      {
        id: 2,
        name: 'Resource 2',
        url: '/test/2',
      },
    ])
  })

  it('resolves customAddPath via joinPaths when not provided', () => {
    const result = resolveCardContentProps(baseParams)

    expect(result.customAddPath).toBe('/test/add')
  })

  it('keeps an explicit customAddPath untouched', () => {
    const result = resolveCardContentProps({
      ...baseParams,
      customAddPath: '/custom/add',
    })

    expect(result.customAddPath).toBe('/custom/add')
  })

  it('normalizes slashes when basePath already ends in one', () => {
    const result = resolveCardContentProps({
      ...baseParams,
      basePath: '/test/',
    })

    expect(result.customAddPath).toBe('/test/add')
    expect(result.resources[0]?.url).toBe('/test/1')
  })

  it('derives userCanAddResource from isUserAllowedTo by default', () => {
    const result = resolveCardContentProps({
      ...baseParams,
      isUserAllowedTo: (permission) => permission === 'application:create',
    })

    expect(result.userCanAddResource).toBe(true)
    expect(result.userPermissionsErrorMessage).toBeUndefined()
  })

  it('reports userPermissionsErrorMessage when not allowed', () => {
    const result = resolveCardContentProps({
      ...baseParams,
      isUserAllowedTo: () => false,
    })

    expect(result.userCanAddResource).toBe(false)
    expect(result.userPermissionsErrorMessage).toBe(
      'You do not have permission to perform this action.'
    )
  })

  it('overrides the permission check for the project API tokens special case', () => {
    const result = resolveCardContentProps({
      ...baseParams,
      resourceType: 'api-token',
      resourceTypeLabelSingular: 'API Token',
      resourceTypeLabelPlural: 'API Tokens',
      isUserAllowedTo: () => true,
      isProjectOwner: {
        data: false,
        isLoading: false,
      },
    })

    expect(result.userCanAddResource).toBe(false)
    expect(result.userPermissionsErrorMessage).toBe(
      'Only the organization owner can manage API Tokens.'
    )
  })

  it('allows project API tokens when the user is the project owner', () => {
    const result = resolveCardContentProps({
      ...baseParams,
      isProjectOwner: {
        data: true,
        isLoading: false,
      },
    })

    expect(result.userCanAddResource).toBe(true)
    expect(result.userPermissionsErrorMessage).toBeUndefined()
  })

  it('stays loading for project API tokens while the general permissions check is still in flight, even once ownership resolves', () => {
    const result = resolveCardContentProps({
      ...baseParams,
      isLoadingPermissions: true,
      isProjectOwner: {
        data: true,
        isLoading: false,
      },
    })

    expect(result.isLoading).toBe(true)
  })

  it('is loading while resources or permissions are loading', () => {
    expect(
      resolveCardContentProps({ ...baseParams, isLoadingResources: true })
        .isLoading
    ).toBe(true)
    expect(
      resolveCardContentProps({ ...baseParams, isLoadingPermissions: true })
        .isLoading
    ).toBe(true)
    expect(resolveCardContentProps(baseParams).isLoading).toBe(false)
  })
})
