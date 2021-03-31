import React, { useCallback } from 'react'
import { components, OptionTypeBase, Props as SelectProps } from 'react-select'

import iconLoader from '../../../helpers/iconLoader'
import { getColor } from '../../../helpers/theme'

import Loader from '../../../app/components/core/Loader'
import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'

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

export interface OptionProps {
  icon?: string
  value: any
  label: string
  isCreateLink?: boolean
}

interface SelectComponentProps extends SelectProps<OptionTypeBase> {
  options?: OptionProps[]
  className?: string
  placeholder?: string
  name?: string
  type?: string
  error?: Record<string, any>
  dataError?: Record<string, any>
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
  isLoading?: boolean
  inputref?: React.MutableRefObject<any>
  disabled?: boolean
  readOnly?: boolean
}

const LoadingMessage = () => (
  <Wrapper>
    <BoxLoader>
      <Loader
        variant="circleBubble"
        color={getColor('primary')}
        size={5}
        text=""
      />
    </BoxLoader>
  </Wrapper>
)

const NoOptionsMessage = (props: any) => {
  const noOptions = () => {
    if (props.options.length === 0) {
      return <NoOption>No options...</NoOption>
    }
  }

  const noMatching = () => {
    if (props.selectProps.inputValue) {
      return (
        <NoOption>
          No matching itens for "{props.selectProps.inputValue}"...
        </NoOption>
      )
    }
  }

  return (
    <Wrapper>
      {noOptions()}
      {noMatching()}
    </Wrapper>
  )
}

const DropdownIndicator = (props: any) => (
  <components.DropdownIndicator {...props}>
    {iconLoader('sortIcon')}
  </components.DropdownIndicator>
)

const Option = (props: any) => (
  <components.Option {...props}>
    <OptionValue isCreateLink={props.data.isCreateLink}>
      {props.data?.icon && (
        <Icon isCreateLink={props.data.isCreateLink}>
          {iconLoader(props.data.icon, 18)}
        </Icon>
      )}
      <OptionLabel>{props.data.label}</OptionLabel>
    </OptionValue>
  </components.Option>
)

const SingleValue = (props: any) => (
  <OptionSelected>
    {props.data?.icon && (
      <Icon optionSelected>{iconLoader(props.data.icon, 18)}</Icon>
    )}
    <OptionSelectedLabel>{props.data.label}</OptionSelectedLabel>
  </OptionSelected>
)

const Placeholder = (args: any) => {
  const hasError = Boolean(Object.keys(args.selectProps).includes('error'))
  if (hasError && args.selectProps.error) {
    const error = args.selectProps.error
    const isTypeRequired =
      Object.keys(error).includes('type') && error.type === 'required'

    if (!isTypeRequired) {
      return (
        <components.Placeholder {...args}>
          Error loading data
        </components.Placeholder>
      )
    }
  }

  return <components.Placeholder {...args}>Select...</components.Placeholder>
}

const reactSelectCustomComponents = {
  Option,
  SingleValue,
  DropdownIndicator,
  LoadingIndicator: () => null,
  LoadingMessage,
  NoOptionsMessage,
  Placeholder,
}

const Select = (props: SelectComponentProps) => {
  const customStyles = {
    control: (base: any) => ({
      ...base,
      boxShadow: 'none',
    }),
    menuList: (provided: any) => ({
      ...provided,
      paddingTop: 0,
      paddingBottom: 0,
      fontSize: '13px',
      maxHeight: 120,
    }),
    placeholder: (provided: any) => ({
      ...provided,
      color: props.error ? '#9198A5' : '#ABB4C5',
      height: '13px',
      fontFamily: 'Roboto',
      fontSize: '13px',
      fontStyle: props.publicStyle?.fontStylePlaceholder,
    }),
  }

  const customTheme = useCallback(
    (theme: any) => ({
      ...theme,
      colors: {
        ...theme.colors,
        primary50: '#786efdcc',
        primary: '#786efdcc',
      },
    }),
    []
  )

  return (
    <Container>
      <ReactSelect
        classNamePrefix="devopness"
        className={`translate ${props.className || ''}`}
        styles={customStyles}
        theme={customTheme}
        components={reactSelectCustomComponents}
        options={props.options}
        placeholder={props.placeholder}
        hasError={Boolean(props.error)}
        blurInputOnSelect
        ref={props.inputref}
        isSearchable={!props.readOnly}
        menuIsOpen={props.readOnly ? false : undefined}
        isDisabled={props.disabled}
        {...props}
      />

      {Boolean(props.error) && <ErrorMessageComponent error={props.error} />}
    </Container>
  )
}

export default Select
