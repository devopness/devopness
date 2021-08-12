export const convertBytesToGB = (value: number | string) => {
  if (isNaN(Number(value))) {
    return 0
  }

  const bytes = 1024
  const result = Number(value) / bytes

  return result.toFixed(0)
}
