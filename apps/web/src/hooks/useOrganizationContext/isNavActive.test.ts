import {
  isCredentialsNavActive,
  isEnvironmentApplicationsNavActive,
  isEnvironmentHomeNavActive,
  isEnvironmentServersNavActive,
  isEnvironmentSettingsNavActive,
  isHomeNavActive,
  isOrgSettingsNavActive,
  isProjectEnvironmentsNavActive,
  isProjectHomeNavActive,
  isProjectSettingsNavActive,
  isProjectsNavActive,
  isRolesNavActive,
  isTeamsNavActive,
} from './isNavActive'

describe('isHomeNavActive', () => {
  it('returns true only on organization root', () => {
    expect(isHomeNavActive('/@acme', 'acme')).toBe(true)
    expect(isHomeNavActive('/@acme/', 'acme')).toBe(true)
  })

  it('returns false on descendant organization routes', () => {
    expect(isHomeNavActive('/@acme/projects', 'acme')).toBe(false)
    expect(isHomeNavActive('/@acme/credentials', 'acme')).toBe(false)
  })

  it('returns false on project routes', () => {
    expect(isHomeNavActive('/projects/3', 'acme')).toBe(false)
    expect(isHomeNavActive('/projects/3/environments/3', 'acme')).toBe(false)
  })

  it('returns false without url slug', () => {
    expect(isHomeNavActive('/@acme', undefined)).toBe(false)
  })
})

describe('project navigation active states', () => {
  it('highlights only Home on a project root', () => {
    expect(isProjectHomeNavActive('/projects/3', '3')).toBe(true)
    expect(isProjectEnvironmentsNavActive('/projects/3', '3')).toBe(false)
    expect(isProjectSettingsNavActive('/projects/3', '3')).toBe(false)
  })

  it('highlights only Environments on the environments index', () => {
    expect(isProjectHomeNavActive('/projects/3/environments', '3')).toBe(false)
    expect(
      isProjectEnvironmentsNavActive('/projects/3/environments', '3')
    ).toBe(true)
    expect(isProjectSettingsNavActive('/projects/3/environments', '3')).toBe(
      false
    )
  })

  it('does not mark Home active for descendant environment routes', () => {
    expect(isProjectHomeNavActive('/projects/3/environments/3', '3')).toBe(
      false
    )
    expect(
      isProjectHomeNavActive('/projects/3/environments/3/applications', '3')
    ).toBe(false)
  })

  it('keeps descendant project pages on their own item', () => {
    expect(
      isProjectEnvironmentsNavActive('/projects/3/environments/3', '3')
    ).toBe(false)
    expect(
      isProjectEnvironmentsNavActive(
        '/projects/3/environments/3/applications',
        '3'
      )
    ).toBe(false)
  })
})

describe('environment navigation active states', () => {
  it('highlights only Applications on application routes', () => {
    expect(
      isEnvironmentHomeNavActive(
        '/projects/3/environments/3/applications',
        '3',
        '3'
      )
    ).toBe(false)
    expect(
      isEnvironmentApplicationsNavActive(
        '/projects/3/environments/3/applications',
        '3',
        '3'
      )
    ).toBe(true)
    expect(
      isEnvironmentServersNavActive(
        '/projects/3/environments/3/applications',
        '3',
        '3'
      )
    ).toBe(false)
    expect(
      isEnvironmentSettingsNavActive(
        '/projects/3/environments/3/applications',
        '3',
        '3'
      )
    ).toBe(false)
  })

  it('highlights Applications on nested application sub-routes', () => {
    expect(
      isEnvironmentApplicationsNavActive(
        '/projects/3/environments/3/applications/4326#cronjobs',
        '3',
        '3'
      )
    ).toBe(true)
    expect(
      isEnvironmentHomeNavActive(
        '/projects/3/environments/3/applications/4326#cronjobs',
        '3',
        '3'
      )
    ).toBe(false)
    expect(
      isEnvironmentServersNavActive(
        '/projects/3/environments/3/applications/4326#cronjobs',
        '3',
        '3'
      )
    ).toBe(false)
  })

  it('highlights only Servers on server routes', () => {
    expect(
      isEnvironmentHomeNavActive('/projects/3/environments/3/servers', '3', '3')
    ).toBe(false)
    expect(
      isEnvironmentApplicationsNavActive(
        '/projects/3/environments/3/servers',
        '3',
        '3'
      )
    ).toBe(false)
    expect(
      isEnvironmentServersNavActive(
        '/projects/3/environments/3/servers',
        '3',
        '3'
      )
    ).toBe(true)
    expect(
      isEnvironmentSettingsNavActive(
        '/projects/3/environments/3/servers',
        '3',
        '3'
      )
    ).toBe(false)
  })

  it('highlights Servers on nested server sub-routes', () => {
    expect(
      isEnvironmentServersNavActive(
        '/projects/3/environments/3/servers/2275#cron-jobs',
        '3',
        '3'
      )
    ).toBe(true)
    expect(
      isEnvironmentHomeNavActive(
        '/projects/3/environments/3/servers/2275#cron-jobs',
        '3',
        '3'
      )
    ).toBe(false)
    expect(
      isEnvironmentApplicationsNavActive(
        '/projects/3/environments/3/servers/2275#cron-jobs',
        '3',
        '3'
      )
    ).toBe(false)
  })

  it('highlights Servers on hash routes with nested subpaths', () => {
    expect(
      isEnvironmentServersNavActive(
        '/projects/3/environments/3/servers/2275#cron-jobs',
        '3',
        '3'
      )
    ).toBe(true)
  })

  it('highlights only the matching environment item for the environment root', () => {
    expect(
      isEnvironmentHomeNavActive('/projects/3/environments/3', '3', '3')
    ).toBe(true)
    expect(
      isEnvironmentApplicationsNavActive('/projects/3/environments/3', '3', '3')
    ).toBe(false)
    expect(
      isEnvironmentServersNavActive('/projects/3/environments/3', '3', '3')
    ).toBe(false)
    expect(
      isEnvironmentSettingsNavActive('/projects/3/environments/3', '3', '3')
    ).toBe(false)
  })
})

describe('other org navigation active states', () => {
  it('returns true on org projects list and nested project routes', () => {
    expect(isProjectsNavActive('/@acme/projects', 'acme')).toBe(true)
    expect(isProjectsNavActive('/projects/42', 'acme')).toBe(true)
    expect(
      isProjectsNavActive('/projects/42/environments/1/servers', 'acme')
    ).toBe(true)
  })

  it('returns true on org settings and resource routes', () => {
    expect(isOrgSettingsNavActive('/@acme/edit', 'acme')).toBe(true)
    expect(isCredentialsNavActive('/@acme/credentials/9/edit', 'acme')).toBe(
      true
    )
    expect(isTeamsNavActive('/@acme/teams/12/members/3', 'acme')).toBe(true)
    expect(isRolesNavActive('/@acme/roles/5/edit', 'acme')).toBe(true)
  })
})
