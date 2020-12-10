import React, { useCallback } from 'react'
import { components, createFilter } from 'react-select'

import iconLoader from '../../../app/helpers/iconLoader'
import { getColor } from '../../../app/helpers/theme'

import Loader from '../../../app/components/core/Loader'
import ErrorMessageComponent from '../../../app/components/core/ErrorMessage'
import { getResponse4xxErrorMessage } from '../../../app/helpers/forms'

import {BiGitBranch} from 'react-icons/bi'
import {GoGitCommit} from 'react-icons/go'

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

type State = {
  ignoreCase: boolean,
  ignoreAccents: boolean,
  trim: boolean,
  matchFrom: 'start' | 'any',
};

interface Option {
  value: string;
  branch?: string;
  commit?: string;
}

interface SelectProps {
  options?: Option[];
  className?: string;
  placeholder?: string;
  name?: string;
  type?: string;
  inputref?: React.RefObject<HTMLInputElement> | any;
  error?: Record<string, any> | any;
  dataError?: Record<string, any>;
  defaultValue?: string;
  isDisabled?: boolean;
  publicStyle?: {
    fontStyleValue?: string;
    fontStylePlaceholder?: string;
  };
  isLoading?: boolean;
  hideFirstIcon?: boolean;
  hideSecondIcon?: boolean;
}

const SelectCustom = (props: SelectProps) => {

  const customStyles = {
    control: (base: any) => ({
      ...base,
      boxShadow: 'none'
    }),
    menuList: (provided: any) => ({
      ...provided,
      paddingTop: 0,
      paddingBottom: '10px',
      fontSize: '13px',
      marginBottom:'10px',
      maxHeight: 120,
      '::-webkit-scrollbar-thumb':{
        background: '#9398A4',
        borderRadius: '50px',
        border: '2px solid #F5F6FF',
        height: '25px'
      },
      '::-webkit-scrollbar':{
        width: '16px',
        height: '0px',
      },
      '::-webkit-scrollbar-track-piece:end':{
        marginBottom: '20px',
        background: 'transparent'
      },
      '::-webkit-scrollbar-track-piece:start':{
        marginTop: '10px',
        background: 'transparent'
      }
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

    const NoOptionsMessage = useCallback((props: any) => {
      const noOptions = () => {
        if (props?.options.length == 0) {
          return (
            <NoOption>No options...</NoOption>
          )
        }
      }

      const noMatching = () => {
        const inputValue = props?.selectProps?.inputValue

        if (inputValue) {
          return (
          <NoOption>No match itens for "{inputValue}"</NoOption>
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

    const Option = useCallback((props: any) => {
      return (
        <components.Option {...props}>
          <OptionValue>
            {(props.selectProps.hideFirstIcon !== true) && <BiGitBranch opacity={0.5} size={13} style={{minWidth:'13px'}}/>}
            <OptionLabelBranch>{props.data.branch}</OptionLabelBranch>
          </OptionValue>
          <OptionValue>
            {(props.selectProps.hideSecondIcon !== true) && <GoGitCommit opacity={0.5} size={13} style={{minWidth:'13px'}}/>}
            <OptionLabel>{props.data.commit}</OptionLabel>
          </OptionValue>
        </components.Option>
      )
    }, [])

  const SingleValue = useCallback((props: any) => {
    return (
      <OptionSelected>
        <OptionValue>
          {(props.selectProps.hideFirstIcon !== true) && <BiGitBranch opacity={0.5} size={13} style={{minWidth:'13px'}}/>}
          <OptionLabelBranch>{props.data.branch}</OptionLabelBranch>
        </OptionValue>
        <OptionValue>
          {(props.selectProps.hideSecondIcon !== true) && <GoGitCommit opacity={0.5} size={13} style={{minWidth:'13px'}}/>}
          <OptionLabel>{props.data.commit}</OptionLabel>
        </OptionValue>
      </OptionSelected>
    )
  }, [])

  const hasErrorWithNoOptions = (options: any, dataError: Record<string, any> | undefined) => {
    const hasNoOptions = options?.length == 0
    const hasError = dataError != undefined

    return hasNoOptions && hasError
  }

  const Placeholder = useCallback((args: any) => {
    const hasDataError = hasErrorWithNoOptions(
      args?.selectProps?.options,
      args?.selectProps?.dataError
    )

    return (
      <components.Placeholder {...args}>
        {hasDataError ? 'Error data loading' : 'Select...'}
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
    hasDataError: hasErrorWithNoOptions(props?.options, props?.dataError),
    dataErrorMessage: getResponse4xxErrorMessage(props?.dataError)
  }

  const getOptionLabel = (option: any) => {
    return option.branch
  }

  const customFilter = createFilter({
    ignoreCase: true,
    ignoreAccents: true,
    trim: true,
    matchFrom: 'any',
  })

  return (
    <Container>
      <ReactSelect
        classNamePrefix='devopness'
        className={`translate ${props?.className}`}
        styles={customStyles}
        theme={customTheme}
        filterOption={customFilter}
        options={props?.options}
        getOptionLabel={getOptionLabel}
        components={componentConfiguration}
        placeholder={props?.placeholder}
        isLoading={Boolean(props?.options)}
        hasError={(Boolean(props?.error) || Boolean(props?.dataError))}
        hideFirstIcon={Boolean(props?.hideFirstIcon)}
        {...props}
      />

      {
        (Boolean(props?.error) || Boolean(props?.dataError)) &&
        <ErrorMessageComponent
          error={props?.error}
          dataError={dataError}
          name={props?.name}
        />
      }
    </Container>
  )
}

export default SelectCustom
