import moment from 'moment'
import { EMPTY_CONTENT } from 'src/constants/content'

interface FormatTimeOptionsProps {
  /**
   * template text used in `moment().format(String)`
   * read options @ [MomentJS docs: display#format](https://momentjs.com/docs/#/displaying/format/)
   */
  format: string
}

enum ApiTokenExpirationInterval {
  // constants to define # of days in each pre-defined interval
  DAYS_IN_WEEK = 7,
  DAYS_IN_MONTH = 30,
  DAYS_IN_QUARTER = 90,
  DAYS_IN_SEMESTER = 180,
  DAYS_IN_YEAR = 365,
}

function formatTime(time: string, options: FormatTimeOptionsProps) {
  if (!time) {
    return EMPTY_CONTENT
  }
  const { format } = options
  return moment.utc(time).local().format(format)
}

function formatDateTime(
  datetime?: string | null,
  format: string = 'MMMM DD, YYYY, HH:mm:ss'
) {
  return formatTime(datetime ?? '', {
    format,
  })
}

/**
 * DateTime formatter to show timestamps to the user
 *
 * Normalizes zero-offset timezones so the result stays stable across
 * operating systems and ICU implementations.
 *
 * @example "November 21, 2024 at 13:46:07 GMT-3"
 */
function formatTimestamp(date: Date) {
  const formatted = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'shortOffset',
    hourCycle: 'h24',
  }).format(date)

  return formatted.replace(/\sGMT(?:[+-]0|[+-]00|[+-]00:00)$/, ' GMT')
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
    {
      minimumIntegerDigits: 2,
      useGrouping: false,
    }
  )}:${duration.seconds().toLocaleString(undefined, {
    minimumIntegerDigits: 2,
    signDisplay: 'never',
  })}`
  return currentTimer
}

/**
 * Returns a formatted expiration label including both the duration (e.g., "7 days")
 * and the exact expiration date based on the current date.
 *
 * @param days - Number of days until expiration.
 * @returns A string with the expiration period and calculated date
 *          (e.g., "7 days (Sep 03, 2025)").
 *
 * @example
 * formatAPITokenExpirationLabel(7)
 * // "7 days (Sep 03, 2025)"
 */
function formatAPITokenExpirationLabel(days: number): string {
  if (!days || days <= 0) return EMPTY_CONTENT

  const expirationDate = moment().add(days, 'days').format('MMM DD, YYYY')
  return `${days} days (${expirationDate})`
}

/**
 * Returns the expiration datetime based on the chosen expiration period.
 *
 * @param days - Number of days until expiration.
 * @returns A string with the expiration datetime in "YYYY-MM-DD HH:mm:ss".
 *
 * @example
 * getAPITokenExpirationDate(7)
 * // "2025-09-03 15:21:00"
 */
function getAPITokenExpirationDate(days: number): string {
  if (!days || days <= 0) return ''
  return moment().add(days, 'days').format('YYYY-MM-DD HH:mm:ss')
}

export {
  ApiTokenExpirationInterval,
  formatAPITokenExpirationLabel,
  formatDateTime,
  formatDurationTime,
  formatTime,
  formatTimestamp,
  getAPITokenExpirationDate,
}
