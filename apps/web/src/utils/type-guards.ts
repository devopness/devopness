export function isDefined<T>(data: T | undefined): data is T {
  return typeof data !== 'undefined'
}

export type StringUnion<T extends string> = T | Omit<string, T>
