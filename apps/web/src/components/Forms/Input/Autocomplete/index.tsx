import React from 'react'
import { Input } from '@devopness/ui-react'
import MuiAutocomplete, {
  type AutocompleteProps as MuiAutocompleteProps,
} from '@mui/material/Autocomplete'

import { AutocompletePopper } from './styled'

type FreeSoloAutocompleteProps = MuiAutocompleteProps<
  unknown,
  boolean | undefined,
  boolean | undefined,
  true
>

type AutocompleteProps = {
  /**
   * Props passed directly to Input component
   */
  inputProps: Omit<React.ComponentPropsWithoutRef<typeof Input>, 'type'>
  /**
   * Props passed directly to MUI Autocomplete component
   */
  autocompleteProps: Pick<
    FreeSoloAutocompleteProps,
    | 'options'
    | 'onInputChange'
    | 'onChange'
    | 'onBlur'
    | 'value'
    | 'open'
    | 'getOptionLabel'
    | 'renderOption'
    | 'isOptionEqualToValue'
  >
}

function Autocomplete({ inputProps, autocompleteProps }: AutocompleteProps) {
  return (
    <MuiAutocomplete
      {...autocompleteProps}
      freeSolo
      slots={{ popper: AutocompletePopper }}
      renderInput={(params) => {
        const {
          slotProps,
          size: _size,
          fullWidth: _fullWidth,
          ...restParams
        } = params as any

        const {
          className: _muiClassName,
          ref: htmlInputRef,
          ...htmlInputProps
        } = slotProps?.htmlInput || {}

        return (
          <div ref={slotProps?.input?.ref}>
            <Input
              {...inputProps}
              {...restParams}
              {...htmlInputProps}
              ref={htmlInputRef}
              style={{
                height: '30px',
                padding: '10px 15px',
                ...inputProps?.style,
                ...htmlInputProps?.style,
              }}
              type="text"
            />
          </div>
        )
      }}
    />
  )
}

export { Autocomplete }
