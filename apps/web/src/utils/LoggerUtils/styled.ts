import styled from 'styled-components'

import { getColor, getFont } from '../../helpers/theme'

interface ContainerLazyLogProps {
  $heightSearchbar: number
}

// Styles copied from @melloware/react-logviewer's SearchBar buttons so this
// copy action, portaled into the search bar, renders like the library's own.
export const StyledCopyLogButton = styled.button`
  background: none;
  border: none;
  margin-right: 10px;
  color: #464646;
  fill: #464646;
  /* Uniform padding keeps the SVG aligned with the library's icons: its
   * 3px/1px padding plus our vertical-align: middle shifts ours 1px down. */
  padding: 3px;
  font-family: ${getFont('mono')};
  font-size: 12px;
  cursor: pointer;

  &:disabled {
    cursor: default;
  }

  svg {
    height: 15px;
    fill: currentColor;
    vertical-align: middle;
  }
`

export const ContainerLazyLog = styled.div<ContainerLazyLogProps>`
  display: block;
  position: relative;
  max-width: 100%;
  max-height: 394px;

  .react-lazylog {
    position: relative;
    background-color: ${getColor('blue.800')};
    border-top: 1px solid ${getColor('slate.450')};
    border-bottom-left-radius: 18px;
    border-bottom-right-radius: 18px;

    &::-webkit-scrollbar {
      width: auto;
    }
    &::-webkit-scrollbar-track {
      width: 10px;
    }
    &::-webkit-scrollbar-thumb {
      border-radius: 20px;
      background-color: ${getColor('gray.615')};
      border: 3px solid transparent;
      background-clip: content-box;
    }
    &::-webkit-scrollbar-corner {
      outline: none;
      border: none;
      background-color: transparent;
    }
  }

  .react-lazylog-searchbar {
    position: relative;

    box-sizing: border-box;
    height: ${(props) => props.$heightSearchbar}px;
    width: relative;
    background-color: ${getColor('blue.800')};
    border-bottom: none;
  }

  .react-lazylog-searchbar-input {
    position: relative;
    box-sizing: border-box;
    height: 20px;
    width: 200px;
    border: none;
    border-radius: 3px;
    font-family: ${getFont('roboto')};
    font-size: 12px;
    outline: none;
    background-color: ${getColor('gray.900')};

    &:focus {
      background-color: white;
      color: ${getColor('gray.900')};
    }

    &::placeholder {
      font-family: ${getFont('roboto')};
      color: ${getColor('purple.300')};
    }
  }

  .react-lazylog-searchbar-filter {
  }

  .react-lazylog-searchbar-matches {
    position: relative;

    color: ${getColor('purple.300')};
    fill: ${getColor('purple.300')};
  }

  .react-lazylog-line {
    position: relative;
    font-family: ${getFont('mono')};
  }

  .react-lazylog-line:hover {
    background-color: ${getColor('gray.900')};
  }

  .react-lazylog-line a {
    margin: 0px;
    padding: 0px;
    margin-right: 10px;
    min-width: 36px;
    width: auto;
  }

  .react-lazylog-line span span span {
    background-color: ${getColor('amber.400')};
  }
`
