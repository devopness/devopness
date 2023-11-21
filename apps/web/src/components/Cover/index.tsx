import type { PropsWithChildren } from 'react'
import React, { Fragment } from 'react'
import { withBreakpoints } from 'react-breakpoints'

import { Container } from './styled'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type { Color } from 'src/helpers/theme'

const variants: Record<string, any> = {
  white: getImageAssetURLFor('logo_devopness_beta.png'),
  colored: getImageAssetURLFor('logo_devopness_alfa.png'),
}

interface CoverProps {
  logo: string
  className?: string
  breakpoints: Record<string, any>
  currentBreakpoint?: any
  backgroundColor?: Extract<Color, `tailwind.${string}`>
}

function Cover({
  breakpoints,
  currentBreakpoint,
  className,
  logo = 'colored',
  backgroundColor = 'tailwind.blue.10',
  children,
}: PropsWithChildren<CoverProps>) {
  const viewPortMobile = breakpoints.mobile
  const viewPortCurrentBreakpoint = breakpoints[currentBreakpoint]

  return (
    <Fragment>
      {viewPortCurrentBreakpoint > viewPortMobile && (
        <Container
          className={className}
          backgroundColor={backgroundColor}
        >
          <img
            src={variants[logo]}
            alt="devopness"
          />
          {children}
        </Container>
      )}
    </Fragment>
  )
}

export default withBreakpoints(Cover)
