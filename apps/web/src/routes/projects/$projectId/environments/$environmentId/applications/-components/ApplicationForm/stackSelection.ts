type StackSelectionValue = {
  programmingLanguage: string
  framework: string
}

/**
 * Decode the persisted stack token so edit mode can preload the selection
 * without storing extra form fields.
 */
function parseStackSelectionValue(
  stackSelection?: string
): StackSelectionValue | undefined {
  if (!stackSelection) return undefined

  const [programmingLanguage, framework] = stackSelection.split(':')

  if (!programmingLanguage || !framework) return undefined

  return {
    programmingLanguage,
    framework,
  }
}

export { parseStackSelectionValue }
