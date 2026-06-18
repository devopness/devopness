import { resolveOrganizationUrlSlug } from './resolveOrganizationUrlSlug'

describe('resolveOrganizationUrlSlug', () => {
  it('prefers route url slug over project organization', () => {
    expect(
      resolveOrganizationUrlSlug({
        urlSlugFromRoute: 'acme',
        projectOrganizationUrlSlug: 'other',
      })
    ).toBe('acme')
  })

  it('falls back to project organization when route has no slug', () => {
    expect(
      resolveOrganizationUrlSlug({
        projectOrganizationUrlSlug: 'acme',
      })
    ).toBe('acme')
  })

  it('returns undefined when neither source is available', () => {
    expect(resolveOrganizationUrlSlug({})).toBeUndefined()
  })
})
