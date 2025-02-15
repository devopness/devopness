const GIT_EXTENSION_PATTERN = /\.git$/
const HTTPS_PREFIX = 'https://'

/**
 * Attempts to parse a string as a URL and extract its pathname
 * @param urlString - The string to parse as URL
 * @returns The pathname without .git extension, or the original string if parsing fails
 */
function tryParseUrl(urlString: string): string {
  try {
    return new URL(urlString).pathname.replace(GIT_EXTENSION_PATTERN, '')
  } catch {
    try {
      return new URL(`${HTTPS_PREFIX}${urlString}`).pathname.replace(
        GIT_EXTENSION_PATTERN,
        ''
      )
    } catch {
      return urlString
    }
  }
}

/**
 * Format url to {owner}/{repo}
 *
 * @param urlOrRepo Repository url from a source provider or "{owner}/{repo}" string
 *
 * @throws TypeError if param url's pathname does not match {owner}/{repo} format
 *
 * @example
 *
 * getOwnerRepoFromUrl('https://github.com/devopness/devopness') // => devopness/devopness
 * getOwnerRepoFromUrl('https://bitbucket.com/devopness/devopness-web-app') // => devopness/devopness-web-app
 * getOwnerRepoFromUrl('https://github.com/devopness/devopness?search=params+should+be+removed') // => devopness/devopness
 * getOwnerRepoFromUrl('https://github.com/devopness/devopness.git') // => devopness/devopness
 * getOwnerRepoFromUrl('https://github.com/') // throws TypeError
 *
 */
function getOwnerRepoFromUrl(urlOrRepo: string) {
  // Only attempt URL parsing if the string contains a dot (indicating a domain)
  const urlOrRepoWithoutDomain = urlOrRepo.includes('.')
    ? tryParseUrl(urlOrRepo)
    : urlOrRepo

  if (urlOrRepoWithoutDomain.length === 0) {
    throw TypeError(`Empty URL pathname`)
  }

  // split pathname in segments, removing empty segments
  // e.g trailing and leading slashes
  const urlSegments = urlOrRepoWithoutDomain.split('/').filter(Boolean)

  if (urlSegments.length < 2) {
    throw TypeError(
      `Invalid format: expected "{username}/{repo}" or URL, received "${urlSegments.join('/')}"`
    )
  }

  const userRepo = `${urlSegments.at(0)}/${urlSegments.at(1)}`

  return userRepo
}

export { getOwnerRepoFromUrl }
