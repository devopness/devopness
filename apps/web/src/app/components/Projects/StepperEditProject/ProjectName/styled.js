import styled from 'styled-components'
import CoreButton from 'app/components/core/Button'
import CoreStep from 'app/components/core/MultiStepForm/Step'
import CoreText from 'app/components/core/Text'
import { getMiniCardBackground, getColor } from 'app/helpers/theme'

export const FormContainer = styled.form`
  display:flex;
  flex-direction:column;
  justify-content:center;
`
export const ProjectInitial = styled(CoreText)`
    &&&{
      text-transform: uppercase;
      font-weight: bold;
      font-size: 82px;
      color: #2E374E;
    }
`

export const ImageContainer = styled.div`
  border-radius:42px;
  height:126px;
  width:126px;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-self: center;

`
export const Button = styled(CoreButton)`
  margin: 20px 0 0;
  width: ${props => props.fullWidth && '100%'};
  max-width:100%;
  align-self: center;
  height:unset;
  padding: 10px 0px;

  
`
export const FormDisplay = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`
export const Image = styled.div`
  background :${props => props.imagePath ? `url(${props.imagePath})` : getMiniCardBackground(1)};
  border:1px solid ${getColor('stroke')};
  background-position:center;
  background-size:contain;
  background-repeat:no-repeat;
  height:100%;
  width:100%;
  border-radius:42px;
  align-self: center;


`

export const Step = styled(CoreStep)`
  display: grid;
  text-align: center;
  align-items: center;
  grid-template-columns: repeat(6, 1fr);
  justify-content:center;
  & form {
    width: 100%;
    max-width: 412px;
  }
`

export const ActionButtons = styled.div`
  display:grid;
  grid-template-columns:1fr 1fr;
  grid-gap:30px;
  padding-top:2em;

`
export const NameStepItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  /* grid-template-rows:; */
  padding: 84px 0;
  justify-items: center;

  & img {
    width: 100%;
    height: auto;
    max-width: 336px;
  }
`
