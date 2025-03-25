import { convertMegabytesToGB, formatTextToSingular } from './format'

describe('convertMegabytesToGB', () => {
  it('converts megabytes to gigabytes correctly for whole numbers', () => {
    expect(convertMegabytesToGB(2048)).toEqual('2')
    expect(convertMegabytesToGB(512)).toEqual('0.5')
    expect(convertMegabytesToGB(0)).toEqual('0')
  })

  it('handles decimal megabyte values', () => {
    expect(convertMegabytesToGB(1024)).toEqual('1')
    expect(convertMegabytesToGB(256)).toEqual('0.3')
  })

  it('converts string megabyte values to gigabytes correctly', () => {
    expect(convertMegabytesToGB('2048')).toEqual('2')
    expect(convertMegabytesToGB('512')).toEqual('0.5')
    expect(convertMegabytesToGB('')).toEqual('0')
  })

  it('handles invalid inputs gracefully', () => {
    expect(convertMegabytesToGB('not a number')).toEqual('0')
    expect(convertMegabytesToGB(-1024)).toEqual('0')
    expect(convertMegabytesToGB(null)).toEqual('0')
    expect(convertMegabytesToGB(undefined)).toEqual('0')
  })

  it('handles very large numbers', () => {
    expect(convertMegabytesToGB(1048576)).toEqual('1024') // 1 TB in GB
    expect(convertMegabytesToGB(Number.MAX_SAFE_INTEGER)).toEqual(
      (Number.MAX_SAFE_INTEGER / 1024).toFixed(0)
    )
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
