import React, { useCallback, useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import type { NamedProps as SelectProps } from 'react-select'
import { createFilter } from 'react-select'
import type { CreatableProps } from 'react-select/creatable'

import {
  Option,
  SingleValue,
  DropdownIndicator,
  LoadingMessage,
  NoOptionsMessage,
  Placeholder,
} from './CustomComponents'
import { ReactSelect, Container, ReactCreatableSelect } from './styled'
import { ErrorMessageComponent } from 'src/components/ErrorMessage'
import type { IconType as Icon } from 'src/helpers/iconLoader'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined, typedMemo } from 'src/utils/type-guards'

type OptionProps<T = unknown> = {
  icon?: Icon | Omit<string, Icon>
  iconSize?: number
  value: T
  label: string
  isCreateLink?: boolean
}

type SelectComponentProps<TOption> = Omit<
  SelectProps<OptionProps<TOption>, true>,
  'noOptionsMessage'
> &
  CreatableProps<OptionProps<TOption>, false> &
  Pick<Parameters<typeof ErrorMessageComponent>[0], 'error'> & {
    inputref?: React.RefObject<HTMLSelectElement>
    options: OptionProps<TOption>[]
    publicStyle?: {
      fontStyleValue?: string
      fontStylePlaceholder?: string
    }
    readOnly?: boolean
    /** When enabled, will set defaultValue if a single option is available
     *
     * Note that if using a default value, in useForm hook, it needs to be
     * a falsy value; otherwise the auto select behavior will not be applied
     */
    shouldAutoSelectSingleOption?: boolean
    /** Whether the user can add custom options */
    isCreatable?: boolean
    /** Text to display when there are no options */
    noOptionsMessage?:
      | string
      | ((obj: { inputValue: string }) => React.ReactNode)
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
  error,
  shouldAutoSelectSingleOption = true,
  defaultValue,
  options,
  menuIsOpen,
  placeholder,
  isCreatable,
  noOptionsMessage,
  ...restProps
}: SelectComponentProps<TOption>) {
  const values = useFormValues()
  const { setValue, clearErrors } = useFormContext()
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
    options.filter((option) => !option.isCreateLink).length === 1

  useEffect(() => {
    if (!isDefined(restProps.name)) return
    if (!shouldGetFirstOption) return
    const option = options.at(0)

    if (!isDefined(option)) return
    if (option?.isCreateLink) return

    const value = values[restProps.name]
    if (Boolean(value)) return

    clearErrors(restProps.name)
    setValue(
      restProps.name,
      restProps.isMulti
        ? [
            option,
          ]
        : option
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    options,
    shouldGetFirstOption,
  ])

  const SelectComponent =
    isCreatable && !readOnly ? ReactCreatableSelect : ReactSelect

  return (
    <Container>
      <SelectComponent
        inputRef={inputref}
        classNamePrefix="devopness"
        className={`translate ${className || ''}`}
        theme={customTheme}
        components={reactSelectCustomComponents}
        isSearchable={!readOnly}
        menuIsOpen={readOnly ? false : menuIsOpen}
        styles={customStyles}
        readOnly={readOnly}
        hasError={Boolean(error)}
        filterOption={customFilter}
        blurInputOnSelect
        defaultValue={shouldGetFirstOption ? options.at(0) : defaultValue}
        options={restProps.isLoading ? [] : options}
        placeholder={placeholder ?? 'Select...'}
        noOptionsMessage={
          typeof noOptionsMessage === 'string'
            ? ({ inputValue }: { inputValue: string }) =>
                inputValue
                  ? `No matching itens for "${inputValue}"...`
                  : noOptionsMessage
            : noOptionsMessage
        }
        {...restProps}
      />
      {Boolean(error) && <ErrorMessageComponent error={error} />}
    </Container>
  )
}

export type { OptionProps }
export default typedMemo(Select)
