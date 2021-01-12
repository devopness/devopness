import React from 'react'
import iconLoader from '../../../helpers/iconLoader'

import {
  Wrapper,
  WrapperContent,
  Icon,
  Label
} from './styled'

type AlertProps = {
  type: 'error' | 'success' | 'warning';
  alertDescription: string;
}

const iconByTypes = (type: ('error' | 'success' | 'warning')) => {
  switch (type) {
    case 'error':
      return iconLoader('error', 13)
    case 'success':
      return iconLoader('checkCircle', 13)
    case 'warning':
      return iconLoader('warning', 13)
  }
}

const Alert = (props: AlertProps) => (
  <Wrapper>
    <WrapperContent type={props.type}>
      <Icon type={props.type}>{iconByTypes(props.type)}</Icon>
      <Label className='translate'>{props.alertDescription}</Label>
    </WrapperContent>
  </Wrapper>
)

export default React.memo(Alert)
