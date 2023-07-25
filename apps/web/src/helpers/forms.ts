/* eslint-disable @typescript-eslint/no-unused-vars */
import pick from 'lodash/pick'
export const REQUIRED = 'Field is required!'
export const EMAIL = 'Field must be a valid email!'
export const PASSWORD = 'Password should have at least 6 characters!'
export const AT_LEAST_100 = 'SSH keys must be at least 100 chars longer!'

interface ErrorData {
  errors: []
  message: string
  status: string
}

export const propsToValues = {
  fromInitialState: (initialState: any) => (props: any) =>
    pick(Object.assign({}, initialState, props), Object.keys(initialState)),
}

export const isSubmitDisabled = (form: any) =>
  form.errors &&
  form.touched &&
  Object.keys(form.errors).length &&
  Object.keys(form.touched).length &&
  !form.isValid
// TODO: rever essa logica, acredito ser
// possivel fazer sem Object.entries
export const parseFetchErrors = (error: ErrorData) => {
  const { errors, message } = error
  const parsedErrors = errors
    ? Object.entries(errors).map(
        ([
          key,
          value,
        ]) => value[0]
      )
    : []
  const parsedMessage = message

  const errorMessages = [
    parsedMessage,
    ...parsedErrors,
  ].filter((x) => x)

  return errorMessages
}

export const hasError = (touched: [], errors: [], name: number) =>
  Boolean(touched[name] && errors[name])

export const defaultErrorMessages = {
  required: 'This field is required!',
}

export const getResponse4xxErrorMessage = (
  error: Record<string, any> | undefined
) => {
  const regexForCode4xx = /^[4][0-9]{2}$/
  if (error) {
    let statusCode = null

    if (Object.keys(error).includes('status')) {
      statusCode = error.status
    }

    if (regexForCode4xx.test(statusCode)) {
      if (Object.keys(error).includes('message')) {
        return error.message || null
      } else if (Object.keys(error).includes('errors')) {
        const hasPropertyMessage = Object.keys(error.errors).includes('message')
        if (hasPropertyMessage) {
          return error.errors.message
        }
      }
    }
  }

  return defaultErrorMessages.required
}
