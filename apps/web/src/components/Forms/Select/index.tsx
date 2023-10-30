import React, { useCallback, useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import type { OptionTypeBase, Props as SelectProps } from 'react-select'
import { createFilter } from 'react-select'

import {
  Option,
  SingleValue,
  DropdownIndicator,
  LoadingMessage,
  NoOptionsMessage,
  Placeholder,
} from './CustomComponents'
import { ReactSelect, Container } from './styled'
import ErrorMessageComponent from 'src/components/ErrorMessage'
import { isDefined, typedMemo } from 'src/utils/type-guards'

type OptionProps<T = unknown> = {
  icon?: string
  iconSize?: number
  value: T
  label: string
  isCreateLink?: boolean
}

interface SelectComponentProps<TOption> extends SelectProps<OptionTypeBase> {
  inputref?: React.RefObject<HTMLSelectElement>
  options: OptionProps<TOption>[]
  className?: string
  name: string
  isLoading?: boolean
  /** Renders the following error formats, by first match:
   *
   * 1. { type: 'required' }
   *
   * 2. { message: string  }
   *
   * 3. { errors: { message: string } } [1]
   *
   * [1] API Error response
   */
  error?:
    | { type: 'required' }
    | { message: string }
    | { errors: { message: string } }
    | Record<string, any>
    | null
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
  disabled?: boolean
  readOnly?: boolean
  /** When enabled, will set defaultValue if a single option is available
   *
   * Note that if using a default value, in useForm hook, it needs to be
   * a falsy value; otherwise the auto select behavior will not be applied
   */
  shouldAutoSelectSingleOption?: boolean
  /** Whether the menu should remain open/closed */
  openMenu?: boolean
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

function Select<TOption extends unknown>({
  inputref,
  className,
  readOnly,
  disabled,
  error,
  shouldAutoSelectSingleOption = true,
  defaultValue,
  options,
  openMenu,
  placeholder,
  ...restProps
}: SelectComponentProps<TOption>) {
  const { setValue, getValues, clearErrors } = useFormContext()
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
      fontStyle: restProps.publicStyle?.fontStylePlaceholder,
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

  const shouldGetFirstOption =
    shouldAutoSelectSingleOption &&
    !readOnly &&
    (options.length === 1 || options.at(1)?.isCreateLink)

  useEffect(() => {
    if (!shouldGetFirstOption) return
    const option = options.at(0)

    if (!isDefined(option)) return
    if (option?.isCreateLink) return

    const value = getValues()[restProps.name]
    if (Boolean(value)) return

    clearErrors(restProps.name)
    setValue(restProps.name, option)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    options,
  ])

  return (
    <Container>
      <ReactSelect
        inputRef={inputref}
        classNamePrefix="devopness"
        className={`translate ${className || ''}`}
        theme={customTheme}
        components={reactSelectCustomComponents}
        isSearchable={!readOnly}
        menuIsOpen={readOnly ? false : openMenu}
        styles={customStyles}
        isDisabled={disabled}
        readOnly={readOnly}
        hasError={Boolean(error)}
        filterOption={customFilter}
        blurInputOnSelect
        defaultValue={shouldGetFirstOption ? options.at(0) : defaultValue}
        options={restProps.isLoading ? [] : options}
        placeholder={placeholder ?? 'Select...'}
        {...restProps}
      />

      {Boolean(error) && <ErrorMessageComponent error={error as object} />}
    </Container>
  )
}

export type { OptionProps }
export default typedMemo(Select)
