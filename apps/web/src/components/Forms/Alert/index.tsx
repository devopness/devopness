import React from 'react'
import iconLoader from '../../../app/helpers/iconLoader'

import {
  Wrapper,
  WrapperContent,
  Icon,
  Label
} from './styled'

type AlertProps = {
  type: string;
  alertDescription: string;
}

const Alert = (props: AlertProps) => (
  <Wrapper>
    <WrapperContent type={props.type}>
      <Icon type={props.type}>{iconLoader(props.type, 13)}</Icon>
      <Label className='translate'>{props.alertDescription}</Label>
    </WrapperContent>
  </Wrapper>
)

export default Alert
