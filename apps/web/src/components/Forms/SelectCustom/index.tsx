import React, { memo, useCallback, useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import type {
  Props as NamedProps,
  GroupBase,
  SelectComponentsConfig,
} from 'react-select'
import { createFilter } from 'react-select'

import {
  Option,
  SingleValue,
  DropdownIndicator,
  LoadingMessage,
  NoOptionsMessage,
  Placeholder,
} from './CustomComponents'
import { Container, ReactSelect } from './styled'
import { ErrorMessageComponent } from 'src/components/ErrorMessage'
import { isDefined } from 'src/utils/type-guards'

interface OptionProps {
  label: string
  iconNameLabel?: string
  labelDescription: string
  iconNameLabelDescription?: string
  value: any
}

interface SelectProps
  extends NamedProps<OptionProps>,
    Pick<Parameters<typeof ErrorMessageComponent>[0], 'error'> {
  name: string
  isLoading?: boolean
  className?: string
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
  /** When enabled, will set defaultValue if a single option is available */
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
} as unknown as Partial<
  SelectComponentsConfig<OptionProps, boolean, GroupBase<OptionProps>>
>

function SelectCustom({
  className,
  publicStyle,
  error,
  inputref,
  readOnly,
  disabled,
  hideFirstIcon,
  shouldAutoSelectSingleOption = true,
  defaultValue,
  options,
  openMenu,
  placeholder,
  ...restProps
}: SelectProps) {
  const { setValue, getValues, clearErrors } = useFormContext()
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
    stringify: (option) =>
      `${(option.data as OptionProps).label} ${(option.data as OptionProps).labelDescription}`,
    matchFrom: 'any',
  })

  const shouldGetFirstOption =
    shouldAutoSelectSingleOption && !readOnly && options.length === 1

  useEffect(() => {
    if (!shouldGetFirstOption) return
    const option = options.at(0)

    if (!isDefined(option)) return

    const value = getValues()[restProps.name]
    if (Boolean(value)) return

    clearErrors(restProps.name)
    setValue(restProps.name, option)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    restProps.name,
    shouldGetFirstOption,
    options,
  ])

  return (
    <Container>
      <ReactSelect
        {...(restProps as any)}
        classNamePrefix="devopness"
        className={`translate ${className || ''}`}
        styles={customStyles as any}
        theme={customTheme}
        components={reactSelectCustomComponents as any}
        filterOption={customFilter as any}
        hasError={Boolean(error)}
        blurInputOnSelect
        isSearchable={!readOnly}
        menuIsOpen={readOnly ? false : openMenu}
        isDisabled={disabled}
        hideFirstIcon={Boolean(hideFirstIcon)}
        defaultValue={shouldGetFirstOption ? options.at(0) : defaultValue}
        options={restProps.isLoading ? [] : options}
        placeholder={placeholder ?? 'Select...'}
      />

      {Boolean(error) && <ErrorMessageComponent error={error} />}
    </Container>
  )
}

export type { OptionProps }
export default memo(SelectCustom)
