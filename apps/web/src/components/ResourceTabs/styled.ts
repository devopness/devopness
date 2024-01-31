import styled from 'styled-components'
import { Tabs as MuiTabs, Tab as MuiTab } from '@material-ui/core'
import { getColor, getFont } from 'src/helpers/theme'

export const Tabs = styled(MuiTabs)`
  &.MuiTabs-root {
    height: 40px;
    min-height: 40px;
    position: -webkit-sticky; /* Safari */
    position: sticky;
    top: 0;
    background-color: ${getColor('tailwind.white')};
    z-index: 998; /* same z-index as Submenu component */
  }

  & .MuiTabScrollButton-root {
    width: 1.25rem; /* => 20px */
  }

  & .MuiTabs-indicator {
    background-color: ${getColor('tailwind.purple.500')};
  }
`

export const Tab = styled(MuiTab)`
  &.MuiTab-root {
    min-width: auto;
  }

  & .MuiTab-wrapper {
    color: ${getColor('tailwind.blue.950')};
    text-transform: capitalize;
    font-family: ${getFont('robotoDefault')};
    font-size: 14px;
    font-weight: 500;
    line-height: 100%;
    letter-spacing: normal;
  }

  &.Mui-selected .MuiTab-wrapper {
    color: ${getColor('tailwind.purple.500')};
    font-weight: 600;
  }

  &.MuiTab-textColorInherit {
    opacity: 1;
  }
`
