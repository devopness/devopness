import React from 'react'
import PropTypes from 'prop-types'
import { components } from 'react-select'

import iconLoader from 'app/helpers/iconLoader'
import { getColor } from 'app/helpers/theme'

import Loader from 'app/components/core/Loader'
import ErrorMessageComponent from 'app/components/core/ErrorMessage'

import {
  ReactSelect,
  Container,
  OptionSelected,
  OptionSelectedLabel,
  OptionValue,
  Icon,
  OptionLabel,
  Wrapper,
  BoxLoader,
  NoOption,
} from './styled'

const LoadingMessage = () => (
  <Wrapper>
    <BoxLoader>
      <Loader variant='circleBubble' color={getColor('primary')} size={5} />
    </BoxLoader>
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
      {props.data?.icon && <Icon noSelected>{iconLoader(props.data.icon, 18)}</Icon>}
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

const Select = ({ className, error, options, placeholder, ...restProps }) => {
  const customStyles = {
    control: (base) => ({
      ...base,
      boxShadow: 'none'
    }),
    menuList: (provided, state) => ({
      ...provided,
      paddingTop: 0,
      paddingBottom: 0,
      fontSize: '13px',
      maxHeight: 120,
    }),
    placeholder: (provided, state) => ({
      ...provided,
      color: error ? '#9198A5' : '#ABB4C5',
      height: '13px',
      fontFamily: 'Roboto',
      fontSize: '13px',
    })
  }

  const customTheme = theme => ({
    ...theme,
    colors: {
      ...theme.colors,
      primary50: '#786efdcc',
      primary: '#786efdcc',
    },
  })

  const componentConfiguration = {
    Option,
    SingleValue,
    DropdownIndicator,
    LoadingIndicator: () => null,
    LoadingMessage,
    NoOptionsMessage
  }

  return (
    <Container>
      <ReactSelect
        classNamePrefix='devopness'
        className={className}
        styles={customStyles}
        theme={customTheme}
        options={options}
        placeholder={placeholder}
        components={componentConfiguration}
        hasError={Boolean(error)}
        {...restProps}
      />

      {Boolean(error) && <ErrorMessageComponent error={error} name={restProps.name} />}
    </Container>
  )
}

Select.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.node,
      value: PropTypes.string.isRequired,
    })
  ),
  className: PropTypes.string,
  error: PropTypes.object,
  placeholder: PropTypes.string,
}

Option.propTypes = {
  data: PropTypes.any
}

SingleValue.propTypes = {
  data: PropTypes.any
}

export default Select
