import cronValidate from 'cron-validate'
import cronstrue from 'cronstrue'

import 'cronstrue/locales/en'

/**
 * Converts a cron expression into a human-readable English description.
 *
 * This function performs two steps:
 * 1. Validates the cron expression using `cron-validate` with the `"default"` preset.
 * 2. If valid, generates a verbose, 24-hour format English description using `cronstrue`.
 *
 * @param {string} cronExpression - A cron expression string (e.g., `"*\/5 * * * *"`).
 *
 * @returns {{
 *   ok: true,
 *   value: string,
 *   error?: never
 * } | {
 *   ok: false,
 *   value?: never,
 *   error: string
 * }}
 * A discriminated union result object:
 * - When `ok` is `true`, `value` contains the human-readable description.
 * - When `ok` is `false`, `error` contains a descriptive validation or parsing error message.
 *
 * @example
 * const result = getHumanReadableCronFrequency('*\/5 * * * *')
 * if (result.ok) {
 *   console.log(result.value) // "Every 5 minutes"
 * } else {
 *   console.error(result.error)
 * }
 *
 * @remarks
 * - Validation uses the `default` preset from `cron-validate`.
 * - Output is always generated in English (`locale: 'en'`),
 *   with unverbose phrasing and 24-hour time format.
 * - Any parsing exception thrown by `cronstrue` is caught and
 *   returned as a structured error.
 */
function getHumanReadableCronFrequency(cronExpression: string): {
  ok: boolean
  value: string
  error: string
} {
  if (!cronExpression || typeof cronExpression !== 'string') {
    return {
      ok: false,
      value: '',
      error: 'Cron expression is required',
    }
  }

  const validation = cronValidate(cronExpression, { preset: 'default' })

  if (validation.isError()) {
    return {
      ok: false,
      value: '',
      error: `Invalid cron expression: ${String(validation.getError())}`,
    }
  }

  try {
    const humanReadable = cronstrue.toString(cronExpression, {
      locale: 'en',
      verbose: false,
      use24HourTimeFormat: true,
    })

    return {
      ok: true,
      value: humanReadable,
      error: '',
    }
  } catch (err) {
    return {
      ok: false,
      value: '',
      error: `Invalid cron expression: ${String(err)}`,
    }
  }
}

export default getHumanReadableCronFrequency
