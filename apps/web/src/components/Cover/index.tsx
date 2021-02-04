import React, { PropsWithChildren } from 'react'
import Typography from '@material-ui/core/Typography'
import { withBreakpoints } from 'react-breakpoints'

import Logo from '../../app/components/core/Logo'

import { Container } from './styled'

interface CoverProps {
  logo?: any;
  className?: string;
  breakpoints: Record<string, any>;
  currentBreakpoint?: any;
}

const Cover = (props: PropsWithChildren<CoverProps>): JSX.Element => (
  <React.Fragment>
    {
      props?.breakpoints[props?.currentBreakpoint] > props?.breakpoints.mobile &&
      <Container className={props?.className} {...props}>
        <Logo variant={props?.logo} />
        {props?.children}
      </Container>
    }
  </React.Fragment>
)

export default withBreakpoints(Cover)
