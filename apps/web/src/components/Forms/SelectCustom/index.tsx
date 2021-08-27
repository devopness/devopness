import React, { memo, useCallback } from 'react'
import { createFilter, NamedProps } from 'react-select'

import ErrorMessageComponent from 'src/app/components/core/ErrorMessage'

import {
  Option,
  SingleValue,
  DropdownIndicator,
  LoadingMessage,
  NoOptionsMessage,
  Placeholder,
} from './CustomComponents'

import { Container, ReactSelect } from './styled'

export interface OptionProps {
  label: string
  iconNameLabel?: string
  labelDescription: string
  iconNameLabelDescription?: string
  value: any
}

interface SelectProps extends NamedProps {
  name: string
  isLoading?: boolean
  error?: Record<string, any>
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
  inputref?: React.RefObject<HTMLSelectElement>
  readOnly?: boolean
  disabled?: boolean
  hideFirstIcon?: boolean
  hideSecondIcon?: boolean
  options: OptionProps[]
}

const reactSelectCustomComponents = {
  Option,
  SingleValue,
  DropdownIndicator,
  LoadingMessage,
  NoOptionsMessage,
  Placeholder,
  LoadingIndicator: () => null,
}

const SelectCustom = ({
  className,
  publicStyle,
  error,
  inputref,
  readOnly,
  disabled,
  hideFirstIcon,
  ...restProps
}: SelectProps) => {
  const customStyles = {
    control: (base: any) => ({
      ...base,
      boxShadow: 'none',
    }),
    menuList: (provided: any) => ({
      ...provided,
      paddingTop: 0,
      paddingBottom: '10px',
      fontSize: '13px',
      marginBottom: '10px',
      maxHeight: 120,
      '::-webkit-scrollbar-thumb': {
        background: '#9398A4',
        borderRadius: '50px',
        border: '2px solid #F5F6FF',
        height: '25px',
      },
      '::-webkit-scrollbar': {
        width: '16px',
        height: '0px',
      },
      '::-webkit-scrollbar-track-piece:end': {
        marginBottom: '20px',
        background: 'transparent',
      },
      '::-webkit-scrollbar-track-piece:start': {
        marginTop: '10px',
        background: 'transparent',
      },
    }),
    placeholder: (provided: any) => ({
      ...provided,
      color: error ? '#9198A5' : '#ABB4C5',
      height: '13px',
      fontFamily: 'Roboto',
      fontSize: '13px',
      fontStyle: publicStyle?.fontStylePlaceholder,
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

  const customFilter = createFilter({
    ignoreCase: true,
    ignoreAccents: true,
    trim: true,
    stringify: (option) => {
      return `${option.data.label} ${option.data.labelDescription}`
    },
    matchFrom: 'any',
  })

  return (
    <Container>
      <ReactSelect
        inputRef={inputref}
        classNamePrefix="devopness"
        className={`translate ${className || ''}`}
        styles={customStyles}
        theme={customTheme}
        components={reactSelectCustomComponents}
        filterOption={customFilter}
        hasError={Boolean(error)}
        blurInputOnSelect
        isSearchable={!readOnly}
        menuIsOpen={readOnly ? false : undefined}
        isDisabled={disabled}
        hideFirstIcon={Boolean(hideFirstIcon)}
        {...restProps}
      />

      {Boolean(error) && <ErrorMessageComponent error={error} />}
    </Container>
  )
}

export default memo(SelectCustom)
