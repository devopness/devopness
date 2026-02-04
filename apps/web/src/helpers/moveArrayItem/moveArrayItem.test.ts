import { moveArrayItem } from '.'

const baseData = [
  0,
  1,
  2,
  3,
]
describe('', () => {
  it('Should move the first item to the next position', () => {
    const { fromIndex, toIndex, data } = {
      data: baseData,
      fromIndex: 0,
      toIndex: 1,
    }
    const result = moveArrayItem(data, fromIndex, toIndex)

    expect(result).toEqual([
      1,
      0,
      2,
      3,
    ])
  })
  it('Should move the first item to the last postion', () => {
    const { fromIndex, toIndex, data } = {
      data: baseData,
      fromIndex: 0,
      toIndex: 3,
    }
    const result = moveArrayItem(data, fromIndex, toIndex)

    expect(result).toEqual([
      1,
      2,
      3,
      0,
    ])
  })
  it('Should move the last item to the first position', () => {
    const { fromIndex, toIndex, data } = {
      data: baseData,
      fromIndex: 3,
      toIndex: 0,
    }
    const result = moveArrayItem(data, fromIndex, toIndex)

    expect(result).toEqual([
      3,
      0,
      1,
      2,
    ])
  })
  it('Should perform two movement considering the previous one', () => {
    const { fromIndex, toIndex, data } = {
      data: baseData,
      fromIndex: 3,
      toIndex: 0,
    }
    const firstResult = moveArrayItem(data, fromIndex, toIndex)
    const secondResult = moveArrayItem(firstResult, fromIndex, toIndex)

    expect(secondResult).toEqual([
      2,
      3,
      0,
      1,
    ])
  })
})
