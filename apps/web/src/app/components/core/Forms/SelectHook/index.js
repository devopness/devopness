import React from 'react'
import PropTypes from 'prop-types'
import { components } from 'react-select'

import iconLoader from '../../../../../helpers/iconLoader'

import ErrorMessageComponent from 'app/components/core/ErrorMessage'
import Loader from 'app/components/core/Loader'

import {
  ReactSelect,
  Label,
  Container,
  OptionSelected,
  OptionSelectedLabel,
  OptionValue,
  Icon,
  OptionLabel,
  Wrapper,
  NoOption,
} from './styled'

const LoadingMessage = () => (
  <Wrapper>
    <Loader variant='bubbleSpinner' />
  </Wrapper>
)

const NoOptionsMessage = () => (
  <Wrapper>
    <NoOption>No Options...</NoOption>
  </Wrapper>
)

const DropdownIndicator = props => (
  <components.DropdownIndicator {...props}>
    {iconLoader('sortIcon')}
  </components.DropdownIndicator>
)

const Option = (props) => (
  <components.Option {...props}>
    <OptionValue>
      {props.data?.icon && (
        <Icon noSelected>{iconLoader(props.data.icon, 18)}</Icon>
      )}
      <OptionLabel>{props.data.label}</OptionLabel>
    </OptionValue>
  </components.Option>
)

const SingleValue = (props) => (
  <OptionSelected>
    {props.data?.icon && <Icon>{iconLoader(props.data.icon, 18)}</Icon>}
    <OptionSelectedLabel>{props.data.label}</OptionSelectedLabel>
  </OptionSelected>
)

const customStyles = {
  menuList: (provided) => ({
    ...provided,
    paddingTop: 0,
    paddingBottom: 0,
    fontSize: '13px',
  }),
  placeholder: (provided) => ({
    ...provided,
    color: '#9198A5',
    height: '13px',
    fontFamily: 'Roboto',
    fontSize: '13px',
  }),
}

const Select = ({
  label,
  className,
  error,
  options,
  placeholder,
  ...restProps
}) => {
  const componentConfiguration = {
    Option,
    SingleValue,
    DropdownIndicator,
    LoadingIndicator: () => null,
    LoadingMessage,
    NoOptionsMessage,
  }

  return (
    <Container>
      {label && <Label>{label}</Label>}

      <ReactSelect
        classNamePrefix="devopness"
        className={className}
        styles={customStyles}
        options={options}
        placeholder={placeholder}
        components={componentConfiguration}
        hasError={Boolean(error)}
        {...restProps}
      />
      {Boolean(error) && <ErrorMessageComponent error={error} />}
    </Container>
  )
}

Select.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.node,
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ),
  className: PropTypes.string,
  label: PropTypes.string,
  error: PropTypes.object,
  placeholder: PropTypes.string,
}

Option.propTypes = {
  data: PropTypes.any,
}

SingleValue.propTypes = {
  data: PropTypes.any,
}

export default Select
