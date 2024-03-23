import styled from 'styled-components'
import Popper from '@mui/material/Popper'
import { autocompleteClasses } from '@mui/material/Autocomplete'

export const AutocompletePopper = styled(Popper)`
  & .${autocompleteClasses.listbox} .${autocompleteClasses.option} {
    font-size: 13px;
    min-height: 42px;
  }
`
