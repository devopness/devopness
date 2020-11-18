import React, { memo, useCallback, useMemo } from 'react'
import { components } from 'react-select'

import iconLoader from '../../../app/helpers/iconLoader'
import { getColor } from '../../../app/helpers/theme'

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

interface Option {
  icon?: any;
  value: string;
  label: string;
}

interface SelectProps {
  options?: Option[];
  className?: string;
  placeholder?: string;
  name?: string;
  type?: string;
  inputref?: React.RefObject<HTMLInputElement> | any;
  error?: Record<string, any> | any;
  defaultValue?: string;
  isDisabled?: boolean;
  publicStyle?: {
    fontStyleValue?: string;
    fontStylePlaceholder?: string;
  };
  isLoading?: boolean;
}

const Select = (props: SelectProps) => {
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
      color: props?.error ? '#9198A5' : '#ABB4C5',
      height: '13px',
      fontFamily: 'Roboto',
      fontSize: '13px',
      fontStyle: props?.publicStyle?.fontStylePlaceholder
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

  const NoOptionsMessage = useCallback(() => (
    <Wrapper>
      <NoOption>No Options...</NoOption>
    </Wrapper>
  ), [])

  const DropdownIndicator = useCallback((props: any) => (
    <components.DropdownIndicator {...props}>
      {iconLoader('sortIcon')}
    </components.DropdownIndicator>
  ), [])

  const Option = useCallback((props: any) => (
    <components.Option {...props}>
      <OptionValue>
        {props.data?.icon && <Icon>{iconLoader(props.data.icon, 18)}</Icon>}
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
        className={props?.className}
        styles={customStyles}
        theme={customTheme}
        options={props?.options}
        placeholder={props?.placeholder}
        components={componentConfiguration}
        isLoading={Boolean(props?.options)}
        hasError={Boolean(props?.error)}
        {...props}
      />

      {
        Boolean(props?.error) &&
        <ErrorMessageComponent error={props?.error} name={props?.name} />
      }
    </Container>
  )
}

export default memo(Select)
