import moment from 'moment'

import { EMPTY_CONTENT } from 'src/constants/content'

interface FormatTimeOptionsProps {
  /**
   * template text used in `moment().format(String)`
   * read options @ [MomentJS docs: display#format](https://momentjs.com/docs/#/displaying/format/)
   */
  format: string
}

function formatTime(time: string, options: FormatTimeOptionsProps) {
  if (!time) {
    return EMPTY_CONTENT
  }
  const { format } = options
  return moment.utc(time).local().format(format)
}

function formatDateTime(datetime?: string | null) {
  return formatTime(datetime ?? '', { format: 'MMMM DD, YYYY, HH:mm:ss' })
}

function formatDurationTime(
  startDate?: string | null,
  finalDate?: string | null
) {
  const currentMoment = moment()
  const finalMoment = finalDate !== null ? moment(finalDate) : currentMoment
  const startMoment = startDate !== null ? moment(startDate) : currentMoment

  const duration = moment.duration(finalMoment.diff(startMoment))
  // NOTE: moment.duration().asMinutes() !== moment.duration().minutes()
  // moment.duration().minutes() gets the minutes (0 - 59).
  // moment.duration().asMinutes() gets the length of the duration in minutes.
  // Read more @ [MomentJS docs: durations#minutes](https://momentjs.com/docs/#/durations/minutes/)
  // NOTE: the same relation is seen in moment.duration().seconds()
  const currentTimer = `${Math.floor(duration.asMinutes()).toLocaleString(
    undefined,
    { minimumIntegerDigits: 2, useGrouping: false }
  )}:${duration.seconds().toLocaleString(undefined, {
    minimumIntegerDigits: 2,
    signDisplay: 'never',
  })}`
  return currentTimer
}

export { formatTime, formatDateTime, formatDurationTime }
