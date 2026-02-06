import type React from 'react'
import StepLabelCore from '@material-ui/core/StepLabel'
import StepperCore from '@material-ui/core/Stepper'
import { makeStyles, withStyles } from '@material-ui/core/styles'
import type { Color } from 'src/helpers/theme'
import { getColor } from 'src/helpers/theme'
import styled from 'styled-components'

interface PropsStyled {
  key?: string
  type?: string
  disabled?: boolean
  styles?: {
    bgWrapperContent: string
    height: string
  }
  btnForm?: boolean
  small?: boolean
  color?: Color
  icon?: any
  alternativeLabel?: boolean
  children?: JSX.Element
  StepIconComponent?: React.ComponentType<any>
}

interface ButtonContentProps {
  hiddenButton?: boolean
}

export const WrapperContent = styled.section<PropsStyled>`
  grid-column: 4 / 10;
  background: ${({ styles }) =>
    styles && styles.bgWrapperContent && styles.bgWrapperContent};
  height: ${({ styles }) => styles && styles.height && styles.height}px;
`

export const WrapperButton = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;

  width: 100%;
  height: 126px;
`

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: auto 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const PreviousButtons = styled.div<ButtonContentProps>`
  display: flex;
  justify-content: flex-start;
  align-items: center;

  grid-column: 1 / 2;
  grid-row: 1 / 2;
`

export const CancelButton = styled.div<ButtonContentProps>`
  grid-column: 5 / 6;
  grid-row: 1 / 2;
  ${({ hiddenButton }) => hiddenButton && 'display: none'};
`

export const NextAndConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`

export const Stepper = withStyles({
  root: {
    border: 0,
    borderBottom: `1px solid ${getColor('slate.300')}`,
    color: '#FFF',
    backgroundColor: '#FFF',
    minHeight: 0,
    padding: 0,
    margin: 0,
  },
  horizontal: {
    alignItems: 'flex-start',
  },
})(StepperCore)

export const StepLabel = styled(StepLabelCore)<PropsStyled>`
  .MuiStepLabel-label.MuiStepLabel-alternativeLabel {
    margin-top: 5px;
  }
`

export const DisplayStep = styled.div<PropsStyled>`
  display: ${({ disabled }: PropsStyled) => disabled && 'none'};
  margin: 0;
  padding: 0;
`

export const useStylesMain = makeStyles(() => ({
  root: {
    width: '100%',
  },
  labelContainer: {
    lineHeight: 1,
    letterSpacing: 0,
    fontWeight: 'normal',
    fontSize: '11px',
    color: getColor('slate.400'),
  },
  active: {
    color: getColor('purple.800'),
  },
}))

export const useStyleStepIconStyles = makeStyles({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    fontFamily: 'Roboto',
    fontSize: 11,
    lineHeight: 1,
    width: 12,
    height: 12,
    margin: 0,
    padding: 0,
    color: `${getColor('slate.400')}`,
    backgroundColor: getColor('indigo.100'),
    border: `1px solid ${getColor('slate.300')}`,
    borderRadius: '50%',
    zIndex: 1,
  },
  active: {
    color: '#FFF',
    backgroundColor: getColor('purple.800'),
    border: `1px solid ${getColor('purple.800')}`,
    fontWeight: 'normal',
  },
})

export const useStylesStep = makeStyles(() => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    border: 0,
    width: '100%',
    height: '100%',
    fontSize: 11,
    margin: 0,
    padding: 0,
    paddingTop: 6,
    paddingBottom: 8,
    paddingLeft: 15,
    paddingRight: 15,
  },
  active: {
    borderTop: `1px solid ${getColor('purple.800')}`,
  },
}))
