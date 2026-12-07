interface ConfigFileEntryLike {
  target?: string
  type?: string
  entry_kind?: string
}

/**
 * Centralizes the entry-kind decision so file/link UI code does not repeat
 * raw API string checks in multiple places.
 */
export function isConfigFileSymlink(entry?: ConfigFileEntryLike | null) {
  return (
    entry?.entry_kind === 'symlink' ||
    entry?.target === 'resource-symlink' ||
    entry?.type === 'symlink'
  )
}
