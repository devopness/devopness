import React from 'react'

import { iconLoader } from '@devopness/ui-react'
import type { Icon } from '@devopness/ui-react'

import Button from 'src/components/Button'
import type { ButtonType } from 'src/components/Button'

type IconLoaderProps = {
  id?: string
  accessorName?: Icon
  size?: number
  color?: string
  opacity?: number
  label?: string
  text?: string
  children?: React.ReactNode
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  buttonType?: ButtonType
}

function IconLoader({
  accessorName,
  size = 13,
  color = '',
  opacity = 1,
  label = '',
  text = '',
  children,
  onClick,
  id,
  buttonType,
}: IconLoaderProps) {
  return (
    <Button
      id={id}
      buttonType={buttonType}
      onClick={onClick}
      noPadding
      noMargin
    >
      <>{iconLoader(accessorName, size, color, opacity, label)}</>
      {text && <span>{text}</span>}
      {children}
    </Button>
  )
}

export default iconLoader
export type {
  /** @deprecated use Icon instead */
  Icon as IconType,
  Icon,
}
export { IconLoader }
