import pick from 'lodash/pick'

export const REQUIRED = 'Field is required!'
export const EMAIL = 'Field must be a valid email!'
export const PASSWORD = 'Password should have at least 6 characters!'
export const AT_LEAST_100 = 'SSH keys must be at least 100 chars longer!'

export const propsToValues = {
  fromInitialState: (initialState) =>
    (props) => pick(
      Object.assign({}, initialState, props),
      Object.keys(initialState)
    )
}

export const isSubmitDisabled = form => (
  form.errors && form.touched &&
  Object.keys(form.errors).length &&
  Object.keys(form.touched).length &&
  !form.isValid
)

export const parseFetchErrors = error => {
  const { errors, message } = error
  const parsedErrors = errors ? Object.entries(errors).map(([key, value]) => value[0]) : []
  const parsedMessage = message

  const errorMessages = [
    parsedMessage,
    ...parsedErrors
  ].filter(x => x)

  return errorMessages
}

export const hasError = ({ touched, errors }, name) => (
  Boolean(touched[name] && errors[name])
)

export const defaultErrorMessages = {
  required: 'This field is required!',
}

export const getResponse4xxErrorMessage = (dataError) => {
  const regexForCode4xx = /^[4][0-9]{2}$/
  if (regexForCode4xx.test(dataError?.status)) {
    return dataError?.message
  }

  return null
}
