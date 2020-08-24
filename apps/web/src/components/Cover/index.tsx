import React from 'react'
import Typography from '@material-ui/core/Typography'
import { withBreakpoints } from 'react-breakpoints'

import Logo from '../../app/components/core/Logo'

import { Container } from './styled'

interface CoverProps {
  children?: React.ReactNode;
  message?: string;
  logo?: any;
  renderBelow?: boolean;
  className?: string;
  breakpoints: Record<string, any>;
  currentBreakpoint?: any;
  otherProps?: any;
}

const Cover: React.FC<CoverProps> = ({
  children,
  message,
  logo,
  renderBelow,
  className,
  breakpoints,
  currentBreakpoint,
  ...otherProps
}): JSX.Element => (
  <React.Fragment>
    {
      breakpoints[currentBreakpoint] > breakpoints.mobile &&
      <Container className={className} {...otherProps}>
        <Logo variant={logo} />
        {!renderBelow && children}

        {message && <Typography variant='h5'>{message}</Typography>}

        {renderBelow && children}
      </Container>
    }
  </React.Fragment>
)

export default withBreakpoints(Cover)
