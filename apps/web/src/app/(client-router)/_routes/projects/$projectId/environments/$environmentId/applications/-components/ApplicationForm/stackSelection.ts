type StackSelectionValue = {
  programmingLanguage: string
  framework: string
}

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
