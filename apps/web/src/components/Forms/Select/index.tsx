'use client'

import React, { useCallback, useEffect } from 'react'
import { ErrorMessage } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import type {
  GroupBase,
  SelectComponentsConfig,
  Props as SelectProps,
  StylesConfig,
} from 'react-select'
import { createFilter } from 'react-select'
import type { Icon } from 'src/helpers/iconLoader'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined, typedMemo } from 'src/utils/type-guards'

import {
  DropdownIndicator,
  LoadingMessage,
  NoOptionsMessage,
  Option,
  Placeholder,
  SingleValue,
} from './CustomComponents'
import { getSelectStylesForMenuRenderedOutside } from './selectStylesForMenuRenderedOutside'
import { Container, ReactCreatableSelect, ReactSelect } from './styled'

type OptionProps<T = unknown> = {
  icon?: Icon | Omit<string, Icon>
  iconSize?: number
  value: T
  label: string
  isCreateLink?: boolean
}

type SelectComponentProps<TOption> = Omit<
  SelectProps<OptionProps<TOption>, boolean, GroupBase<OptionProps<TOption>>>,
  'noOptionsMessage'
> &
  Pick<Parameters<typeof ErrorMessage>[0], 'error'> & {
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
    /** Format the label for create option */
    formatCreateLabel?: (inputValue: string) => string
    /** Handle create option */
    onCreateOption?: (inputValue: string) => void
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

function Select<TOption>({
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
    valueContainer: (provided: any) => ({
      ...provided,
      display: 'flex',
      flexWrap: 'nowrap',
      overflow: 'hidden',
    }),

    input: (provided: any) => ({
      ...provided,
      flexShrink: 1,
      minWidth: '2px',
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
    options.filter((option) => !(option as OptionProps<TOption>).isCreateLink)
      .length === 1

  useEffect(() => {
    if (!isDefined(restProps.name)) return
    if (!shouldGetFirstOption) return
    const option = options.at(0)

    if (!isDefined(option)) return
    if ((option as OptionProps<TOption>)?.isCreateLink) return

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
  }, [
    options,
    shouldGetFirstOption,
  ])

  const SelectComponent =
    isCreatable && !readOnly ? ReactCreatableSelect : ReactSelect

  const { styles: stylesOverride, ...selectRestProps } =
    restProps as typeof restProps & {
      styles?: StylesConfig<unknown, boolean, GroupBase<unknown>>
    }

  const resolvedStyles: StylesConfig<
    unknown,
    boolean,
    GroupBase<unknown>
  > = restProps.menuPortalTarget
    ? {
        ...customStyles,
        ...getSelectStylesForMenuRenderedOutside(),
        ...stylesOverride,
      }
    : (stylesOverride ?? customStyles)

  return (
    <Container>
      <SelectComponent
        inputRef={inputref}
        classNamePrefix="devopness"
        className={`translate ${className || ''}`}
        theme={customTheme}
        components={
          reactSelectCustomComponents as unknown as SelectComponentsConfig<
            unknown,
            boolean,
            GroupBase<unknown>
          >
        }
        isSearchable={!readOnly}
        menuIsOpen={readOnly ? false : menuIsOpen}
        styles={resolvedStyles}
        readOnly={readOnly}
        $hasError={Boolean(error)}
        filterOption={customFilter as any}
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
        {...(selectRestProps as any)}
      />
      {Boolean(error) && <ErrorMessage error={error} />}
    </Container>
  )
}

export type { OptionProps }
export default typedMemo(Select)
