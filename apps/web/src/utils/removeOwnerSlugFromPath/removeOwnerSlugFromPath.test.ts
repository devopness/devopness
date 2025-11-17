import { removeOwnerSlugFromPath } from '.'

describe('removeOwnerSlugFromPath utils', () => {
  it('Should remove owner slug from a path with slug', () => {
    const path = '/@willian/projects/123'
    const result = removeOwnerSlugFromPath(path)
    expect(result).toEqual('/projects/123')
  })

  it('Should remove owner slug when followed by query parameters', () => {
    const path = '/@john/projects?filter=active'
    const result = removeOwnerSlugFromPath(path)
    expect(result).toEqual('/projects?filter=active')
  })

  it('Should not modify paths without owner slug', () => {
    const path = '/projects/456'
    const result = removeOwnerSlugFromPath(path)
    expect(result).toEqual('/projects/456')
  })

  it('Should handle trailing slashes correctly', () => {
    const path = '/@maria/projects/'
    const result = removeOwnerSlugFromPath(path)
    expect(result).toEqual('/projects/')
  })

  it('Should handle deeply nested paths with slug', () => {
    const path = '/@owner/projects/789/environments/123'
    const result = removeOwnerSlugFromPath(path)
    expect(result).toEqual('/projects/789/environments/123')
  })

  it('Should return original string if it does not start with a slash', () => {
    const path = 'projects/123'
    const result = removeOwnerSlugFromPath(path)
    expect(result).toEqual('projects/123')
  })

  it('Should handle empty path gracefully', () => {
    const path = ''
    const result = removeOwnerSlugFromPath(path)
    expect(result).toEqual('')
  })
})
