import { handleFetchSWR } from '.'

describe('Test handleFetchSWR', () => {
  it('should return the returnValue if condition is true', () => {
    const returnValue = {
      data: 'some data',
    }
    const result = handleFetchSWR(true, returnValue)
    expect(result).toEqual(returnValue)
  })

  it('should return null if condition is false', () => {
    const returnValue = {
      data: 'some data',
    }
    const result = handleFetchSWR(false, returnValue)
    expect(result).toBeNull()
  })
})
