import styled from 'styled-components'
import { getFont, getColor } from '../../helpers/theme'

interface ContainerLazyLogProps {
  heightSearchbar: number
}

export const ContainerLazyLog = styled.div<ContainerLazyLogProps>`
  display: block;
  position: relative;
  max-width: 100%;
  max-height: 394px;

  .react-lazylog {
    position: relative;
    background-color: ${getColor('tailwind.blue.800')};
    border-top: 1px solid ${getColor('gray10')};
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
      background-color: ${getColor('gray50')};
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
    height: ${(props) => props.heightSearchbar}px;
    width: relative;
    background-color: ${getColor('tailwind.blue.800')};
    border-bottom: none;
  }

  .react-lazylog-searchbar-input {
    position: relative;
    box-sizing: border-box;
    height: 20px;
    width: 200px;
    border: none;
    border-radius: 3px;
    font-family: ${getFont('robotoDefault')};
    font-size: 12px;
    outline: none;
    background-color: ${getColor('gray5')};

    &:focus {
      background-color: white;
      color: ${getColor('gray5')};
    }

    &::placeholder {
      font-family: ${getFont('robotoDefault')};
      color: ${getColor('loadingSkeleton')};
    }
  }

  .react-lazylog-searchbar-filter {
  }

  .react-lazylog-searchbar-matches {
    position: relative;

    color: ${getColor('loadingSkeleton')};
    fill: ${getColor('loadingSkeleton')};
  }

  .react-lazylog-line {
    position: relative;
    font-family: ${getFont('robotoMono')};
  }

  .react-lazylog-line:hover {
    background-color: ${getColor('gray5')};
  }

  .react-lazylog-line a {
    margin: 0px;
    padding: 0px;
    margin-right: 10px;
    min-width: 36px;
    width: auto;
  }

  .react-lazylog-line span span span {
    background-color: ${getColor('progress50')};
  }
`
