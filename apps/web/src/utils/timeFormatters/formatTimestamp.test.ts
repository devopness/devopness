import { formatTimestamp } from '.'

describe('formatTimestamp', () => {
  it('Should return parsed time successfully', () => {
    expect(formatTimestamp(new Date('2024-11-21T17:03:46.764Z'))).toEqual(
      'November 21, 2024 at 17:03:46 GMT'
    )

    expect(formatTimestamp(new Date('2024-11-19T02:42:45.764Z'))).toEqual(
      'November 19, 2024 at 02:42:45 GMT'
    )
  })
})
