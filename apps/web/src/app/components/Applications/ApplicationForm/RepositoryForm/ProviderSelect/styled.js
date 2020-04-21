import styled from 'styled-components'

import { getColor, getPropsBackground } from 'app/helpers/theme'

import SelectCore from 'app/components/core/SelectHook'

export const Select = styled(SelectCore)`
  .devopness__option {
    &:last-child {
      color: ${getColor('primary')};
      background: ${getPropsBackground()};
      opacity: 1;
      cursor: pointer;
    }
  }
`
