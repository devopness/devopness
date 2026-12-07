import {
  isCredentialsNavActive,
  isHomeNavActive,
  isProjectsNavActive,
  isRolesNavActive,
  isTeamsNavActive,
} from './isNavActive'

describe('isHomeNavActive', () => {
  it('returns true on organization root', () => {
    expect(isHomeNavActive('/@acme', 'acme')).toBe(true)
    expect(isHomeNavActive('/@acme/', 'acme')).toBe(true)
  })

  it('returns false on projects or project routes', () => {
    expect(isHomeNavActive('/@acme/projects', 'acme')).toBe(false)
    expect(isHomeNavActive('/projects/42', 'acme')).toBe(false)
  })

  it('returns false without url slug', () => {
    expect(isHomeNavActive('/@acme', undefined)).toBe(false)
  })
})

describe('isProjectsNavActive', () => {
  it('returns true on org projects list', () => {
    expect(isProjectsNavActive('/@acme/projects', 'acme')).toBe(true)
    expect(isProjectsNavActive('/@acme/projects/', 'acme')).toBe(true)
  })

  it('returns true on project detail routes', () => {
    expect(isProjectsNavActive('/projects/42', 'acme')).toBe(true)
    expect(
      isProjectsNavActive('/projects/42/environments/1/servers', 'acme')
    ).toBe(true)
  })

  it('returns false on organization home', () => {
    expect(isProjectsNavActive('/@acme', 'acme')).toBe(false)
  })

  it('returns false on teams or roles routes', () => {
    expect(isProjectsNavActive('/@acme/teams', 'acme')).toBe(false)
    expect(isProjectsNavActive('/@acme/roles', 'acme')).toBe(false)
    expect(isProjectsNavActive('/@acme/credentials', 'acme')).toBe(false)
  })

  it('returns false without url slug', () => {
    expect(isProjectsNavActive('/projects/42', undefined)).toBe(false)
  })
})

describe('isCredentialsNavActive', () => {
  it('returns true on org credentials list and nested routes', () => {
    expect(isCredentialsNavActive('/@acme/credentials', 'acme')).toBe(true)
    expect(isCredentialsNavActive('/@acme/credentials/', 'acme')).toBe(true)
    expect(isCredentialsNavActive('/@acme/credentials/9', 'acme')).toBe(true)
    expect(isCredentialsNavActive('/@acme/credentials/9/edit', 'acme')).toBe(
      true
    )
  })

  it('returns false on project credential routes', () => {
    expect(
      isCredentialsNavActive(
        '/projects/42/environments/1/credentials/9',
        'acme'
      )
    ).toBe(false)
  })

  it('returns false on other org sections', () => {
    expect(isCredentialsNavActive('/@acme', 'acme')).toBe(false)
    expect(isCredentialsNavActive('/@acme/projects', 'acme')).toBe(false)
    expect(isCredentialsNavActive('/@acme/teams', 'acme')).toBe(false)
  })

  it('returns false without url slug', () => {
    expect(isCredentialsNavActive('/@acme/credentials', undefined)).toBe(false)
  })
})

describe('isTeamsNavActive', () => {
  it('returns true on org teams list and nested routes', () => {
    expect(isTeamsNavActive('/@acme/teams', 'acme')).toBe(true)
    expect(isTeamsNavActive('/@acme/teams/', 'acme')).toBe(true)
    expect(isTeamsNavActive('/@acme/teams/12', 'acme')).toBe(true)
    expect(isTeamsNavActive('/@acme/teams/12/members/3', 'acme')).toBe(true)
  })

  it('returns false on project teams routes', () => {
    expect(isTeamsNavActive('/projects/42/teams/link', 'acme')).toBe(false)
  })

  it('returns false on other org sections', () => {
    expect(isTeamsNavActive('/@acme', 'acme')).toBe(false)
    expect(isTeamsNavActive('/@acme/projects', 'acme')).toBe(false)
    expect(isTeamsNavActive('/@acme/credentials', 'acme')).toBe(false)
    expect(isTeamsNavActive('/@acme/roles', 'acme')).toBe(false)
  })

  it('returns false without url slug', () => {
    expect(isTeamsNavActive('/@acme/teams', undefined)).toBe(false)
  })
})

describe('isRolesNavActive', () => {
  it('returns true on org roles list and nested routes', () => {
    expect(isRolesNavActive('/@acme/roles', 'acme')).toBe(true)
    expect(isRolesNavActive('/@acme/roles/', 'acme')).toBe(true)
    expect(isRolesNavActive('/@acme/roles/5', 'acme')).toBe(true)
    expect(isRolesNavActive('/@acme/roles/5/edit', 'acme')).toBe(true)
  })

  it('returns false on other org sections', () => {
    expect(isRolesNavActive('/@acme', 'acme')).toBe(false)
    expect(isRolesNavActive('/@acme/projects', 'acme')).toBe(false)
    expect(isRolesNavActive('/@acme/credentials', 'acme')).toBe(false)
    expect(isRolesNavActive('/@acme/teams', 'acme')).toBe(false)
  })

  it('returns false without url slug', () => {
    expect(isRolesNavActive('/@acme/roles', undefined)).toBe(false)
  })
})
