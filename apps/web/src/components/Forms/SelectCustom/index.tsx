import React, { useCallback } from 'react'
import { components, createFilter } from 'react-select'

import iconLoader from '../../../helpers/iconLoader'
import { getColor } from '../../../helpers/theme'

import Loader from '../../../app/components/core/Loader'
import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'

import { BiGitBranch } from 'react-icons/bi'
import { GoGitCommit } from 'react-icons/go'

import {
  ReactSelect,
  Container,
  OptionSelected,
  OptionLabelBranch,
  OptionValue,
  OptionLabel,
  Wrapper,
  BoxLoader,
  NoOption,
} from './styled'

interface OptionProps {
  value: string
  branch?: string
  commit?: string
}

interface SelectProps {
  options?: OptionProps[]
  className?: string
  placeholder?: string
  name?: string
  type?: string
  inputref?: React.RefObject<HTMLInputElement> | any
  error?: Record<string, any> | any
  dataError?: Record<string, any>
  defaultValue?: string
  publicStyle?: {
    fontStyleValue?: string
    fontStylePlaceholder?: string
  }
  hideFirstIcon?: boolean
  hideSecondIcon?: boolean
  isLoading?: boolean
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
  const inputValue = props.selectProps.inputValue

  const noOptions = () => {
    if (props.options.length === 0 && !inputValue) {
      return <NoOption>No options...</NoOption>
    }
  }

  const noMatching = () => {
    if (inputValue) {
      return <NoOption>No match itens for "{inputValue}"</NoOption>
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

const Option = (props: any) => {
  return (
    <components.Option {...props}>
      <OptionValue>
        {props.selectProps.hideFirstIcon !== true && (
          <BiGitBranch opacity={0.5} size={13} style={{ minWidth: '13px' }} />
        )}
        <OptionLabelBranch>{props.data.branch}</OptionLabelBranch>
      </OptionValue>
      <OptionValue>
        {props.selectProps.hideSecondIcon !== true && (
          <GoGitCommit opacity={0.5} size={13} style={{ minWidth: '13px' }} />
        )}
        <OptionLabel>{props.data.commit}</OptionLabel>
      </OptionValue>
    </components.Option>
  )
}

const SingleValue = (props: any) => {
  return (
    <OptionSelected>
      <OptionValue>
        {props.selectProps.hideFirstIcon !== true && (
          <BiGitBranch opacity={0.5} size={13} style={{ minWidth: '13px' }} />
        )}
        <OptionLabelBranch>{props.data.branch}</OptionLabelBranch>
      </OptionValue>
      <OptionValue>
        {props.selectProps.hideSecondIcon !== true && (
          <GoGitCommit opacity={0.5} size={13} style={{ minWidth: '13px' }} />
        )}
        <OptionLabel>{props.data.commit}</OptionLabel>
      </OptionValue>
    </OptionSelected>
  )
}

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

const SelectCustom = (props: SelectProps) => {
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
        className={`translate ${props.className || ''}`}
        styles={customStyles}
        theme={customTheme}
        components={reactSelectCustomComponents}
        filterOption={customFilter}
        options={props.options}
        placeholder={props.placeholder}
        hasError={Boolean(props.error)}
        blurInputOnSelect
        ref={props.inputref}
        isSearchable={!props.readOnly}
        menuIsOpen={props.readOnly ? false : undefined}
        isDisabled={props.disabled}
        getOptionLabel={getOptionLabel}
        hideFirstIcon={Boolean(props.hideFirstIcon)}
        {...props}
      />

      {Boolean(props.error) && <ErrorMessageComponent error={props.error} />}
    </Container>
  )
}

export default SelectCustom
