import styled from 'styled-components'

import {
  getColor,
  getPropsBackground,
  getFont,
} from 'app/helpers/theme'

export const Container = styled.div`
  
  input[type=number]::-webkit-inner-spin-button{
    background-color:red;
    height:20px;
    width:20px;
    border-radius:50%;
    border:2px dotted green;
    opacity:1;

  }

  input[type=number]::-webkit-outer-spin-button
  {
    opacity:1;
    
  }
  
  input[type=number]
  {
  }

  display: flex;
  flex-direction: column;
  font-family: ${getFont('robotoDefault')};
  text-align: left;

  font-size: 16px;


  & label {
    color: ${getColor('secondary')};
    padding: 10px 0 10px
  }

  & input {
    border: 2px solid ${({ hasError }) => getColor(!hasError ? 'stroke' : 'error')};
    background: ${({ hasError }) => getColor(!hasError ? 'background' : 'stroke')};

    font-size: 16px;

    border-radius: 30px 30px;
    padding: 10px 20px;

    &:hover, &:focus {
      border-color: ${({ hasError }) => !hasError && getPropsBackground('primary')};
    }

    &::placeholder {
      color: ${({ hasError }) => getColor(!hasError ? 'secondaryVariant' : 'white')};
    }
    
    &&& {
      color: ${getColor('secondary')};
    }
  }


`
