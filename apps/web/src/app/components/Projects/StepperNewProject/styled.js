import styled from 'styled-components'

import Text from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import CoreStep from 'app/components/core/MultiStepForm/Step'

import { getColor, getFont, mediaQueryUpTo } from 'app/helpers/theme'

export const Image = styled.div`
  background :${props => `url(${props.imagePath})`};
  background-position:center;
  background-size:contain;
  background-repeat:no-repeat;
  height:100%;
  width:100%;
`

export const Step = styled(CoreStep)`
  display: grid;
  text-align: center;
  align-items: center;
  grid-template-columns: repeat(6, 1fr);

  & form {
    width: 100%;
    max-width: 412px;
  }
`
export const SubText = styled(Text)`
  font-size: ${props => props.small ? '0.8em' : '1em'} !important; /* Sorry, just did it to overflow MUI :( */
  color: ${getColor('secondary')};
  font-weight: 400 !important; /* Sorry, just did it to overflow MUI :( */
  padding: ${props => props.innerText && '20px 0'};
`

export const Header = styled(Text)`
  color: ${getColor('secondary')};
  
  && {
    font-size: 3em;
    font-family: ${getFont('robotoMontserrat')};
    font-weight: 500;
    ${mediaQueryUpTo('xLarge', `font-size: 2em;`)};
  }
`

export const Tag = styled(CoreButton)`
  background-color: ${getColor('secondary')};
  width: unset;
`

export const Button = styled(CoreButton)`
  margin: 20px 0 0;
  width: ${props => props.fullWidth && '100%'};
`

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 430px;
  align-self: center;
`

export const ControlsContainer = styled.div`
  display: flex;
  justify-content: space-between;
`

export const FormDisplay = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`
export const UserLogoContainer = styled.div`
  padding: 15px;
  border: 1px solid ${getColor('stroke')};
  border-radius: 30px;
  width: min-content;
`
export const UserLogoImage = styled.div`
  background: url(${props => props.src});
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 164px;
  height: 164px;
`

export const NameStepItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 42px 84px 168px 168px;
  padding: 84px 0;
  justify-items: center;

  & img {
    width: 100%;
    height: auto;
    max-width: 336px;
  }
`

export const ImageStepItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 84px 42px 378px;
  padding: 84px 0;
  justify-items: center;
`

export const LogoStepItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 126px 210px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 84px 210px 210px;`)}
  padding: 84px 0;
  justify-items: center;
`
