import { joinPaths } from '.'

describe('joinPaths utils', () => {
  it('Should remove slashes between path and anchors', () => {
    const title = joinPaths([
      ':resourceType',
      ':resourceId',
      '#details',
    ])
    expect(title).toEqual(':resourceType/:resourceId#details')
  })
})
