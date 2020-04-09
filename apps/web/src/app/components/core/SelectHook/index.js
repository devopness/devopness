import React from 'react'
import get from 'lodash/get'
import PropTypes from 'prop-types'
import { components } from 'react-select'

import { defaultErrorMessages } from 'app/helpers/forms'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'
import { ReactSelect, Label, Container, SortIcon } from './styled'

const DropdownIndicator = props => (
  <components.DropdownIndicator {...props}>
    <SortIcon />
  </components.DropdownIndicator>
)

const Select = ({ label, className, error, options, ...restProps }) => (
  <Container>
    {label && <Label>{label}</Label>}

    <ReactSelect
      classNamePrefix='devopness'
      className={className}
      options={options}
      components={{ DropdownIndicator }}
      hasError={Boolean(error)}
      {...restProps}
    />
    {Boolean(error) &&
    <ErrorMessageComponent name={restProps.name}>
      {get(defaultErrorMessages, error.type, '')}
    </ErrorMessageComponent>
    }
  </Container>
)

Select.propTypes = {
  options: PropTypes.arrayOf(PropTypes.shape({
    icon: PropTypes.node,
    value: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  })),
  className: PropTypes.string,
  label: PropTypes.string,
  error: PropTypes.object,
}

export default Select
