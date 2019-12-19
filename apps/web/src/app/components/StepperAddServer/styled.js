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
  
  & img {
    height: 100%;
  }

  & form {
    width: 100%;
  }

  & button {
    min-width: unset;
  }
`
export const SubText = styled(Text)`
  color: ${getColor('secondary')};

  && {
    font-weight: 400;
    font-size: 1.5em;
    ${mediaQueryUpTo('xLarge', `font-size: 1.4em;`)}
    ${mediaQueryUpTo('large', `font-size: 0.9em;`)}
  }
`

export const Header = styled(Text)`
  color: ${getColor('secondary')};

  && {
    font-family: ${getFont('robotoMontserrat')};
    font-size: 2.8em;
    ${mediaQueryUpTo('xLarge', `font-size: 2.5em;`)}
    ${mediaQueryUpTo('large', `font-size: 1.8em;`)}
  }
`

export const Tag = styled(CoreButton)`
  background-color: ${getColor('secondary')};
  width: unset;
`

export const Button = styled(CoreButton)`
  width: 100%;
  margin: 20px 0 0;
`

export const FormContainer = styled.div`
  width: 100%;
  max-width: 420px;
`

export const ServerSpecsItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;  
  padding: 42px 0;
  justify-items: center;
  grid-template-rows: 126px 42px 210px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 110px 42px 210px 150px;`)}
  ${mediaQueryUpTo('large', `grid-template-rows: 84px 42px 210px 150px;`)}

`

export const WaitDeployItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  padding: 84px 0;
  justify-items: center;
  grid-template-rows: 84px 210px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 84px 210px`)};
  ${mediaQueryUpTo('large', `grid-template-rows: 84px 210px`)};
`

export const SelectProviderItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  padding: 42px 0;
  justify-items: center;
  grid-template-rows: 126px 42px 210px 314px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 110px 42px 210px 354px`)};
  ${mediaQueryUpTo('large', `grid-template-rows: 84px 42px 210px 312px`)};
`

export const SelectDBManagerItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  padding: 42px 0;
  justify-items: center;
  grid-template-rows: 168px 126px 210px 64px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 168px 126px 210px 64px`)};
  ${mediaQueryUpTo('large', `grid-template-rows: 126px 84px 210px 64px`)};
`

export const SelectDBItem = styled.div`
  display: grid;
  grid-column: 2 / span 4;
  padding: 42px 0;
  justify-items: center;
  grid-template-rows: 168px 126px 210px 64px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows: 168px 126px 210px 64px;`)}
  ${mediaQueryUpTo('large', `grid-template-rows: 126px 84px 210px 64px;`)}
`

export const ConfirmationItem = styled.div`
  display: grid;
  padding: 42px 0;
  grid-column: 2 / span 4;
  grid-template-rows: 84px 210px 42px;
  ${mediaQueryUpTo('xLarge', `grid-template-rows:  42px 210px 42px;`)}
  ${mediaQueryUpTo('large', `grid-template-rows:  42px 210px 42px;`)}
  justify-items: center;
`
