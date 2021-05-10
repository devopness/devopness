import React, { memo, useCallback } from 'react'
import {
  createFilter,
  OptionTypeBase,
  Props as SelectProps,
} from 'react-select'

import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'
import {
  Option,
  SingleValue,
  DropdownIndicator,
  LoadingMessage,
  NoOptionsMessage,
  Placeholder,
} from './CustomComponents'

import { ReactSelect, Container } from './styled'

export interface OptionProps {
  icon?: string
  value: any
  label: string
  isCreateLink?: boolean
}

interface SelectComponentProps extends SelectProps<OptionTypeBase> {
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
  inputRef?: React.RefObject<HTMLSelectElement>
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

const Select = ({
  inputRef,
  className,
  readOnly,
  disabled,
  options,
  name,
  isLoading,
  placeholder,
  error,
  publicStyle,
  ...restProps
}: SelectComponentProps) => {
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
    matchFrom: 'any',
  })

  return (
    <Container>
      <ReactSelect
        inputRef={inputRef}
        classNamePrefix="devopness"
        className={`translate ${className || ''}`}
        theme={customTheme}
        components={reactSelectCustomComponents}
        isSearchable={!readOnly}
        menuIsOpen={readOnly ? false : undefined}
        styles={customStyles}
        options={options}
        name={name}
        isLoading={isLoading}
        placeholder={placeholder}
        isDisabled={disabled}
        readOnly={readOnly}
        hasError={Boolean(error)}
        publicStyle={publicStyle}
        filterOption={customFilter}
        blurInputOnSelect
        {...restProps}
      />

      {Boolean(error) && <ErrorMessageComponent error={error} />}
    </Container>
  )
}

export default memo(Select)
