import { convertBytesToGB, formatTextToSingular } from './format'

describe('convertBytesToGB', () => {
  it('converts bytes as number to gigaBytes correctly', () => {
    const test = convertBytesToGB(2048)

    expect(test).toEqual('2')
  })

  it('converts bytes as string to gigaBytes correctly', () => {
    const test = convertBytesToGB('2048')

    expect(test).toEqual('2')
  })

  it('returns 0 trying to convert an invalid string', () => {
    const test = convertBytesToGB('not a number')

    expect(test).toEqual(0)
  })
})

describe('formatTextToSingular', () => {
  it('converts plural text to singular', () => {
    expect(formatTextToSingular('applications')).toEqual('application')
  })

  it('handles empty string without errors', () => {
    expect(formatTextToSingular('')).toEqual('')
  })
})
