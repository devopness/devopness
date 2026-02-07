import React from 'react'
import { Input } from '@devopness/ui-react'
import MuiAutocomplete from '@mui/material/Autocomplete'

import { AutocompletePopper } from './styled'

type AutocompleteProps = {
  /**
   * Props passed directly to Input component
   */
  inputProps: Omit<React.ComponentPropsWithoutRef<typeof Input>, 'type'>
  /**
   * Props passed directly to MUI Autocomplete component
   */
  autocompleteProps: Pick<
    React.ComponentPropsWithoutRef<typeof MuiAutocomplete>,
    'options' | 'onInputChange' | 'onChange' | 'onBlur' | 'value' | 'open'
  >
}

function Autocomplete({ inputProps, autocompleteProps }: AutocompleteProps) {
  return (
    <MuiAutocomplete
      {...autocompleteProps}
      freeSolo
      PopperComponent={AutocompletePopper}
      renderInput={({
        size: _size,
        fullWidth: _fullWidth,
        InputLabelProps: _InputLabelProps,
        InputProps: muiInputProps,
        ...params
      }) => (
        <div ref={muiInputProps.ref}>
          <Input
            {...params}
            {...inputProps}
            type="text"
          />
        </div>
      )}
    />
  )
}

export { Autocomplete }
