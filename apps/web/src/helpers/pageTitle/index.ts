const capitalize = (text: string) => {
  if (!text || text.length === 0) {
    return ''
  }

  let words = text.split('-')
  words.forEach((word, i, words) => {
    words[i] = `${word[0].toUpperCase()}${word.slice(1)}`
  })
  return words.join(' ').trim()
}

const isNumber = (a: string) => {
  if (!a) {
    return false
  }
  return Number(a) === +a
}

const isResourceId = (a: string) =>
  // TO DO: add support for resource ids of type UUID, as not only digits are used by Devopness
  isNumber(a)

const singularizeResourceType = (resourceType: string) => {
  let result = resourceType
  if (resourceType[resourceType.length - 1] === 's') {
    result = resourceType.slice(0, resourceType.length - 1)
  }
  return result
}

const buildPageTitleFromUrl = (pageUrl: string): string => {
  let routeParts = (pageUrl + '/').split('/')
  while (routeParts[routeParts.length - 1] === '') {
    routeParts.pop()
  }

  if (routeParts.length === 0) {
    return 'Devopness - Painless DevOps to everyone'
  }

  let resourceIdPositions: Array<number> = []
  for (let i = routeParts.length; i > 0; i--) {
    if (isResourceId(routeParts[i])) {
      resourceIdPositions.push(i)
    }
  }

  let baseResourceType = ''
  let subResourceType = ''
  let operation = ''
  const lastUrlSegment = routeParts[routeParts.length - 1] ?? ''

  switch (lastUrlSegment) {
    case '404':
      baseResourceType = 'Not found'
      break
    case 'actions':
      subResourceType = lastUrlSegment
      baseResourceType = routeParts[resourceIdPositions[0] + 1]
      operation = 'List'
      break
    case 'targets':
      subResourceType = lastUrlSegment
      baseResourceType = `${capitalize(
        singularizeResourceType(routeParts[resourceIdPositions[0] - 1])
      )} Action`
      operation = 'List'
      break
    case 'add':
      subResourceType =
        routeParts[resourceIdPositions[0] + 1] ??
        routeParts[routeParts.length - 2]
      baseResourceType =
        routeParts[resourceIdPositions[0] - 1] ?? subResourceType
      operation = lastUrlSegment
      break
    case 'edit':
      subResourceType = routeParts[resourceIdPositions[0] - 1] ?? ''
      baseResourceType =
        routeParts[resourceIdPositions[1] - 1] ?? subResourceType
      operation = lastUrlSegment
      break
    default:
      if (isResourceId(lastUrlSegment)) {
        operation = 'Details'
        subResourceType = routeParts[resourceIdPositions[0] - 1] ?? ''
        baseResourceType =
          routeParts[resourceIdPositions[1] - 1] ?? subResourceType
      } else {
        subResourceType =
          routeParts[resourceIdPositions[0] + 1] ?? lastUrlSegment
        baseResourceType =
          routeParts[resourceIdPositions[0] - 1] ?? lastUrlSegment
        operation =
          singularizeResourceType(subResourceType) === subResourceType
            ? ''
            : 'List'
      }
      break
  }
  operation = capitalize(operation)

  if (subResourceType === baseResourceType) {
    subResourceType = ''
  }
  baseResourceType = capitalize(singularizeResourceType(baseResourceType))
  subResourceType = capitalize(singularizeResourceType(subResourceType))

  let resourceType = baseResourceType
  if (subResourceType !== '') {
    resourceType = `${baseResourceType} ${subResourceType}`
  }
  const title = `${resourceType} ${operation}`
  // const result = `${title}: Debug: Route: ${pageUrl}_suffix resource: ${baseResourceType}_suffix subresource: ${subResourceType}_suffix Operation: ${operation}_suffix parts: ${routeParts} positions: ${resourceIdPositions.toString()}`
  const result = title

  return result.trim() + ' - Devopness'
}

const setPageTitle = (newTitle: string): void => {
  document.title = newTitle
}

export {
  isResourceId,
  singularizeResourceType,
  buildPageTitleFromUrl,
  setPageTitle,
}
