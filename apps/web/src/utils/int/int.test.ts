import int from '.'

describe('int', () => {
  it('Should assure that given 0 as number it returns the same value', () => {
    const zeroNumber = int(0)
    expect(zeroNumber).toStrictEqual(0)
  })
  it('Should assure that given 0 as string it returns the zero as number', () => {
    const zeroString = int('0')
    expect(zeroString).toStrictEqual(0)
  })
  it('Should assure that given a valid float string it returns undefined', () => {
    const floatStringNumber = int('1002.093')
    expect(floatStringNumber).toStrictEqual(1002)
  })
  it('Should assure that given a valid float number it returns undefined', () => {
    const floatPrimitive = int(2983.093)
    expect(floatPrimitive).toStrictEqual(2983)
  })
  it('Should assure that given a valid int number it returns the same value', () => {
    const biggerNumber = int(2817000)
    const smallerNumber = int(12)

    expect(biggerNumber).toStrictEqual(2817000)
    expect(smallerNumber).toStrictEqual(12)
  })
  it('Should assure that given an invalid string containing number it returns undefined', () => {
    const invalidText = int('12invalid')
    expect(invalidText).toStrictEqual(undefined)
  })
  it('Should assure that given an invalid string containing number it returns undefined', () => {
    const startingWithNumber = int('12invalid')
    const endingWithNumber = int('invalid90')

    expect(startingWithNumber).toStrictEqual(undefined)
    expect(endingWithNumber).toStrictEqual(undefined)
  })
  it('Should assure that given falsy value it returns undefined', () => {
    const nullValue = int(null)
    const undefinedValue = int(undefined)
    const emptyString = int('')

    expect(nullValue).toStrictEqual(undefined)
    expect(undefinedValue).toStrictEqual(undefined)
    expect(emptyString).toStrictEqual(undefined)
  })
  it('Should assure that given a space string it returns undefined', () => {
    const spaceString = int(' ')
    expect(spaceString).toStrictEqual(undefined)
  })
})
