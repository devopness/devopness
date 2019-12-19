import styled from 'styled-components'
import CoreStep from 'app/components/core/MultiStepForm/Step'
import Text from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'

import {
  getColor,
  getFont,
  mediaQueryUpTo,
} from 'app/helpers/theme'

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
  padding: 20px;
  font-size: ${props => props.small ? '0.8em' : '1em'} !important; /* Sorry, just did it to overflow MUI :( */
  color: ${getColor('secondary')};
  font-weight: 400 !important; /* Sorry, just did it to overflow MUI :( */
`

export const Header = styled(Text)`
  font-size: 2em !important; /* Sorry, just did it to overflow MUI :( */
  font-family: ${getFont('robotoMontserrat')} !important; /* Sorry, just did it to overflow MUI :( */
  color: ${getColor('secondary')};
`

export const Tag = styled(CoreButton)`
  background-color: ${getColor('secondary')};
  width: unset;
`

export const Button = styled(CoreButton)`
  width: 100%;
  margin: 20px 0 0;
`

export const ServerSpecsItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 84px 42px 378px;
  padding: 84px 0;
  justify-items: center;
`

export const WaitDeployItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 126px 210px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 84px 210px 210px;`)}
  padding: 84px 0;
  justify-items: center;
`

export const SelectProviderItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 126px 210px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 84px 210px 210px;`)}
  padding: 84px 0;
  justify-items: center;
`
export const SelectDBManagerItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 126px 210px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 84px 210px 210px;`)}
  padding: 84px 0;
  justify-items: center;
`

export const SelectDBItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 126px 210px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 84px 210px 210px;`)}
  padding: 84px 0;
  justify-items: center;
`

export const ConfirmationItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  grid-template-rows: 126px 210px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 84px 210px 210px;`)}
  padding: 84px 0;
  justify-items: center;
`
