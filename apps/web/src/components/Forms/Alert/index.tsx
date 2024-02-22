import React from 'react'

import { Wrapper, WrapperContent, Icon, Label } from './styled'
import iconLoader from 'src/helpers/iconLoader'

type AlertProps = {
  type: 'error' | 'success' | 'warning'
  alertDescription: React.ReactNode
}

const iconByTypes = (type: 'error' | 'success' | 'warning') => {
  switch (type) {
    case 'error':
      return iconLoader('error', 13)
    case 'success':
      return iconLoader('checkCircle', 13)
    case 'warning':
      return iconLoader('warning', 13)
  }
}

function Alert(props: AlertProps) {
  return (
    <Wrapper>
      <WrapperContent type={props.type}>
        <Icon type={props.type}>{iconByTypes(props.type)}</Icon>
        <Label className="translate">{props.alertDescription}</Label>
      </WrapperContent>
    </Wrapper>
  )
}

export default React.memo(Alert)
