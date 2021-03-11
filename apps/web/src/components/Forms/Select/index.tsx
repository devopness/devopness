import React, { useCallback } from 'react'
import { components, OptionTypeBase, Props as SelectProps } from 'react-select'

import iconLoader from '../../../helpers/iconLoader'
import { getColor } from '../../../helpers/theme'

import Loader from '../../../app/components/core/Loader'
import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'
import { getResponse4xxErrorMessage } from '../../../helpers/forms'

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

interface Option {
  icon?: any;
  value: string;
  label: string;
  isCreateLink?: boolean;
}

interface SelectComponentProps extends SelectProps<OptionTypeBase> {
  options?: Option[];
  className?: string;
  placeholder?: string;
  name?: string;
  type?: string;
  inputref?: React.RefObject<HTMLInputElement> | any;
  error?: Record<string, any>;
  dataError?: Record<string, any>;
  publicStyle?: {
    fontStyleValue?: string;
    fontStylePlaceholder?: string;
  };
  isLoading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
}

const Select = (props: SelectComponentProps) => {
  const customStyles = {
    control: (base: any) => ({
      ...base,
      boxShadow: 'none'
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
      fontStyle: props.publicStyle?.fontStylePlaceholder
    })
  }

  const customTheme = (theme: any) => ({
    ...theme,
    colors: {
      ...theme.colors,
      primary50: '#786efdcc',
      primary: '#786efdcc',
    },
  })

  const LoadingMessage = useCallback(() => (
    <Wrapper>
      <BoxLoader>
        <Loader
          variant='circleBubble'
          color={getColor('primary')}
          size={5}
          text=''
        />
      </BoxLoader>
    </Wrapper>
  ), [])

  const NoOptionsMessage = useCallback((props: any) => {
    const noOptions = () => {
      if (props.options.length === 0) {
        return (
          <NoOption>No options...</NoOption>
        )
      }
    }

    const noMatching = () => {
      if (props.selectProps.inputValue) {
        return (
          <NoOption>No matching itens for "{props.selectProps.inputValue}"...</NoOption>
        )
      }
    }

    return (
      <Wrapper>
        {noOptions()}
        {noMatching()}
      </Wrapper>
    )
  }, [])

  const DropdownIndicator = useCallback((props: any) => (
    <components.DropdownIndicator {...props}>
      {iconLoader('sortIcon')}
    </components.DropdownIndicator>
  ), [])

  const Option = useCallback((props: any) => (
    <components.Option {...props}>
      <OptionValue isCreateLink={props.data.isCreateLink}>
        {props.data?.icon && <Icon isCreateLink={props.data.isCreateLink}>{iconLoader(props.data.icon, 18)}</Icon>}
        <OptionLabel>{props.data.label}</OptionLabel>
      </OptionValue>
    </components.Option>
  ), [])

  const SingleValue = useCallback((props: any) => (
    <OptionSelected>
      {props.data?.icon && <Icon optionSelected>{iconLoader(props.data.icon, 18)}</Icon>}
      <OptionSelectedLabel>{props.data.label}</OptionSelectedLabel>
    </OptionSelected>
  ), [])

  const hasErrorWithNoOptions = (options: any, dataError: Record<string, any> | undefined) => {
    const hasNoOptions = options?.length === 0
    const hasError = dataError !== undefined

    return hasNoOptions && hasError
  }

  const Placeholder = useCallback((args: any) => {
    const hasDataError = hasErrorWithNoOptions(
      args?.selectProps.options,
      args?.selectProps.dataError
    )

    return (
      <components.Placeholder {...args}>
        {hasDataError ? 'Error loading data' : 'Select...'}
      </components.Placeholder>
    )
  }, [])

  const componentConfiguration = {
    Option,
    SingleValue,
    DropdownIndicator,
    LoadingIndicator: () => null,
    LoadingMessage,
    NoOptionsMessage,
    Placeholder
  }

  const dataError = {
    hasDataError: hasErrorWithNoOptions(props.options, props.dataError),
    dataErrorMessage: getResponse4xxErrorMessage(props.dataError)
  }

  return (
    <Container>
      <ReactSelect
        classNamePrefix='devopness'
        className={`translate ${props.className || ''}`}
        styles={customStyles}
        theme={customTheme}
        options={props.options}
        placeholder={props.placeholder}
        components={componentConfiguration}
        hasError={(Boolean(props.error) || Boolean(props.dataError))}
        blurInputOnSelect
        isSearchable={!props.readOnly}
        menuIsOpen={props.readOnly ? false : undefined}
        isDisabled={props.disabled}
        {...props}
      />

      {
        (Boolean(props.error) || Boolean(props.dataError)) &&
        <ErrorMessageComponent error={props.error} dataError={dataError} />
      }
    </Container>
  )
}

export default Select
