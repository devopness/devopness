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
  let urlOrRepoWithoutDomain = urlOrRepo

  try {
    urlOrRepoWithoutDomain = new URL(urlOrRepo).pathname.replace(/\.git$/, '')
  } catch (error) {
    // Ignore URL errors, considering user may have sent a valid "{owner}/{repo}" input
  }

  if (urlOrRepoWithoutDomain.length === 0) throw TypeError(`Empty URL pathname`)

  // split pathname in segments, removing empty segments
  // e.g trailing and leading slashes
  const urlSegments = urlOrRepoWithoutDomain.split('/').filter(Boolean)

  if (urlSegments.length < 2) {
    throw TypeError(
      `Invalid format: expected "{username}/{repo}" or URL, received "${urlSegments.join(
        '/'
      )}"`
    )
  }

  const userRepo = `${urlSegments.at(-2)}/${urlSegments.at(-1)}`

  return userRepo
}

export { getOwnerRepoFromUrl }
