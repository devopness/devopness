/**
 * Removes the owner slug prefix from a path string.
 *
 * This function takes a path string as an argument and returns a new path string
 * with the owner slug prefix removed.
 *
 * The owner slug prefix is defined as the string starting with "/@" followed by any
 * characters that are not a forward slash.
 *
 * For example, if the input path is "/@ownerSlug/projects/:projectId", the output path
 * will be "/projects/:projectId".
 */
const removeOwnerSlugFromPath = (path: string) => path.replace(/^\/@[^/]+/, '')

export { removeOwnerSlugFromPath }
