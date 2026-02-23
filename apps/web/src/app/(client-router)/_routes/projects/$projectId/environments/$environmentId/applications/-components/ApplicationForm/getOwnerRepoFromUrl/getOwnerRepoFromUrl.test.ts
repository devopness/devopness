import { getOwnerRepoFromUrl } from '.'

const happyPathVariations = [
  {
    url: 'devopness/devopness',
    expectedResult: 'devopness/devopness',
  },
  {
    url: 'https://github.com/devopness/devopness',
    expectedResult: 'devopness/devopness',
  },
  {
    url: 'github.com/devopness/devopness',
    expectedResult: 'devopness/devopness',
  },
  {
    url: 'bitbucket.com/devopness/devopness',
    expectedResult: 'devopness/devopness',
  },
  {
    url: 'https://bitbucket.com/devopness/devopness',
    expectedResult: 'devopness/devopness',
  },
  {
    url: 'https://github.com/devopness/devopness-web-app',
    expectedResult: 'devopness/devopness-web-app',
  },
  {
    url: 'https://github.com/devopness/devopness?search=params+should+be=removed',
    expectedResult: 'devopness/devopness',
  },
  {
    url: 'https://github.com/devopness/devopness.git',
    expectedResult: 'devopness/devopness',
  },
  {
    url: 'https://github.com/SouJunior/stars-webapp/tree/master',
    expectedResult: 'SouJunior/stars-webapp',
  },
  {
    url: 'gitlab.com/owner/repo',
    expectedResult: 'owner/repo',
  },
  {
    url: 'https://github.com/owner/repo/tree/develop',
    expectedResult: 'owner/repo',
  },
]

const unhappyPathVariations = [
  {
    url: '',
    expectedException: TypeError,
  },
  {
    url: 'blog.png',
    expectedException: TypeError,
  },
  {
    url: 'https://github.com/',
    expectedException: TypeError,
  },
  {
    url: 'invalid.url/only-one-segment',
    expectedException: TypeError,
  },
]

describe('getOwnerRepoFromUrl', () => {
  it.each(unhappyPathVariations)(
    'Should throw if url is "$url"',
    ({ url, expectedException }) => {
      expect(() => getOwnerRepoFromUrl(url)).toThrow(expectedException)
    }
  )

  it.each(happyPathVariations)(
    'Should return owner/repo if url is "$url"',
    ({ url, expectedResult }) => {
      expect(getOwnerRepoFromUrl(url)).toEqual(expectedResult)
    }
  )
})
