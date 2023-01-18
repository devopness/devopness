const insert = <T>(data: T[], index: number, newItem: T): T[] => [
  ...data.slice(0, index),
  newItem,
  ...data.slice(index),
]

export const moveArrayItem = <T>(
  data: T[],
  fromIndex: number,
  toIndex: number
): T[] => {
  const target = data[fromIndex]
  const targerRemoved = data.filter((item, index) => index !== fromIndex)

  return insert(targerRemoved, toIndex, target)
}
