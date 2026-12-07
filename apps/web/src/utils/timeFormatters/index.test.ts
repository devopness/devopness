import moment from 'moment'

import { formatDurationTime, formatTimestamp } from '.'

describe('Test timeFormatters', () => {
  it('Should return parsed duration for same time', () => {
    const time = moment()
    const duration = formatDurationTime(time.toISOString(), time.toISOString())

    expect(duration).toEqual('00:00')
  })

  it('Should return parsed duration for different times in the same day', () => {
    const startTime = moment('2024-03-07T10:00:00')
    const endTime = moment('2024-03-07T15:30:12')
    const duration = formatDurationTime(
      startTime.toISOString(),
      endTime.toISOString()
    )

    expect(duration).toEqual('330:12')
  })

  it('Should return parsed duration for times spanning multiple days', () => {
    const startTime = moment('2024-03-07T18:00:23')
    const endTime = moment('2024-03-08T10:30:00')
    const duration = formatDurationTime(
      startTime.toISOString(),
      endTime.toISOString()
    )

    expect(duration).toEqual('989:37')
  })

  it('Should return "00:00" for null endTime', () => {
    const startTime = moment()
    const duration = formatDurationTime(startTime.toISOString(), null)

    expect(duration).toEqual('00:00')
  })

  it('Should return "00:00" for null startTime and endTime', () => {
    const duration = formatDurationTime(null, null)

    expect(duration).toEqual('00:00')
  })
})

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
