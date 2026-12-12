import { breadcrumb } from './oauthAuthorize'

import type { BreadcrumbGenerator } from '.'

type GenerateBreadcrumbProps = Parameters<BreadcrumbGenerator['generate']>[0]

const props = {
  staticData: {
    breadcrumbsStyle: {
      backgroundColor: '#ffffff',
      borderColor: '#e0e0e0',
    },
    sharedBreadcrumbs: [],
  },
} as unknown as GenerateBreadcrumbProps

function generateFor(pathname: string) {
  const generator = breadcrumb.find(({ regex }) => pathname.match(regex))

  expect(generator).toBeDefined()

  return generator!.generate(props).meta
}

describe('oauth authorize breadcrumb', () => {
  it.each([
    ['/oauth/authorize', 'OAuth Authorize'],
    ['/oauth/authorize/completed', 'OAuth authorization complete'],
    ['/oauth/authorize/canceled', 'OAuth authorization canceled'],
  ])('shows the authorize crumb on %s', (pathname, subcrumbLabel) => {
    const meta = generateFor(pathname)

    expect(meta.breadcrumbs.at(-1)).toMatchObject({
      label: 'Authorize',
      badge: { icon: true, name: 'key' },
    })
    expect(meta.subcrumbs[0].label).toBe(subcrumbLabel)
  })

  it('does not match paths that merely end with an authorize route', () => {
    expect(
      breadcrumb.some(({ regex }) =>
        '/prefix/oauth/authorize/completed'.match(regex)
      )
    ).toBe(false)
  })
})
