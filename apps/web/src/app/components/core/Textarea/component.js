import React from 'react'
import PropTypes from 'prop-types'
import { Field, ErrorMessage } from 'formik'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'

const Textarea = ({ className, label, hasError, ...restProps }) => (
  <div className={className}>
    {label && <label>{label}</label>}

    <Field component='textarea' {...restProps} />
    {hasError && <ErrorMessage component={ErrorMessageComponent} name={restProps.name} />}
  </div>
)

Textarea.propTypes = {
  label: PropTypes.string,
  hasError: PropTypes.bool,
  className: PropTypes.string,
}

export default Textarea
