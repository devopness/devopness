import React, { memo, useCallback } from 'react'
import { createFilter } from 'react-select'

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
  value: any
  option: string
  optionDescription: string
  iconOption?: string
  iconOptionDescription?: string
}

interface SelectProps {
  options: OptionProps[]
  className?: string
  placeholder?: string
  name: string
  isLoading?: boolean
  error?: Record<string, any>
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
  disabled?: boolean
  readOnly?: boolean
  inputref?: React.RefObject<HTMLSelectElement>
  defaultValue?: string
  hideFirstIcon?: boolean
  hideSecondIcon?: boolean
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
  publicStyle,
  className,
  options,
  placeholder,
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

  const getOptionLabel = useCallback((option: any) => {
    return `${option.branch} ${option.commit}`
  }, [])

  const customFilter = createFilter({
    ignoreCase: true,
    ignoreAccents: true,
    trim: true,
    matchFrom: 'any',
  })

  return (
    <Container>
      <ReactSelect
        classNamePrefix="devopness"
        className={`translate ${className || ''}`}
        styles={customStyles}
        theme={customTheme}
        components={reactSelectCustomComponents}
        filterOption={customFilter}
        options={options}
        placeholder={placeholder}
        hasError={Boolean(error)}
        blurInputOnSelect
        inputRef={inputref}
        isSearchable={!readOnly}
        menuIsOpen={readOnly ? false : undefined}
        isDisabled={disabled}
        getOptionLabel={getOptionLabel}
        hideFirstIcon={Boolean(hideFirstIcon)}
        {...restProps}
      />

      {Boolean(error) && <ErrorMessageComponent error={error} />}
    </Container>
  )
}

export default memo(SelectCustom)
