import { comparePaths } from '.'

const happyPathVariations = [
  {
    expected: '/projects',
    pathname: '/projects',
  },
  {
    expected: '/projects',
    pathname: '/projects/', // trailing slash should not affect comparison
  },
  {
    expected: '/:resourceId',
    pathname: '/123',
  },
  {
    expected: '/:resourceType',
    pathname: '/servers',
  },
  {
    expected:
      '/projects/:projectId/environments/:environmentId/:resourceType/actions',
    pathname: '/projects/1/environments/2/servers/actions',
  },
]

const unhappyPathVariations = [
  {
    expected: '/projects',
    pathname: '/profile',
  },
  {
    expected: '/:resourceId',
    pathname: '/servers',
  },
  {
    expected: '/:resourceType',
    pathname: '/123',
  },
  {
    expected:
      '/projects/:projectId/environments/:environmentId/:resourceType/actions',
    pathname: '/projects/1/environments/2/123/actions',
  },
]

describe('Compare Paths Helper', () => {
  it('Should return true if no paths are provided', () => {
    expect(comparePaths('', '')).toEqual(true)
  })

  it.each(happyPathVariations)(
    'Should return true if comparing "$expected" and "$pathname"',
    ({ expected, pathname }) => {
      expect(comparePaths(expected, pathname)).toEqual(true)
    }
  )

  it.each(unhappyPathVariations)(
    'Should return false if comparing "$expected" and "$pathname"',
    ({ expected, pathname }) => {
      expect(comparePaths(expected, pathname)).toEqual(false)
    }
  )
})
