import styled from 'styled-components'
import { makeStyles, withStyles } from '@material-ui/core/styles'
import StepperCore from '@material-ui/core/Stepper'
import StepLabelCore from '@material-ui/core/StepLabel'

import { Color, getColor, getPropsColor } from 'src/helpers/theme'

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
  color?: Extract<Color, `tailwind.${string}`>
  icon?: any
  alternativeLabel?: boolean
  children?: JSX.Element
  StepIconComponent?: Function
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

export const Button = styled.button<PropsStyled>`
  display: flex;
  align-items: center;
  outline: none;
  cursor: pointer;
  padding: ${(props: PropsStyled) =>
    props.small || props.type === 'borderless' ? '5px 15px' : '8px 22px'};
  margin: 0;
  z-index: 5;
  border-radius: 25px;
  font-family: 'Roboto', sans-serif;
  text-transform: uppercase;
  height: ${(props: PropsStyled) => (props.btnForm ? '34px' : 'auto')};
  font-size: ${(props: PropsStyled) => (props.small ? 13 : 18)}px;
  font-weight: ${(props: PropsStyled) => (props.small ? 400 : 500)};
  border-style: ${(props: PropsStyled) =>
    props.type === 'borderless' ? 'none' : 'solid'};
  border-width: ${(props: PropsStyled) => (props.small ? 1 : 2)}px;
  border-color: ${(props: PropsStyled) =>
    props.type === 'outlined' ? '#dfe6ff' : getPropsColor(props.color)};
  color: ${(props: PropsStyled) =>
    props.type ? getPropsColor(props.color) : 'white'};
  background-color: ${(props: PropsStyled) =>
    props.type
      ? props.type === 'borderless'
        ? 'transparent'
        : 'white'
      : getPropsColor(props.color)};
  transition: filter 0.3s;

  &:hover:enabled {
    filter: brightness(75%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: initial;
  }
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
    borderBottom: `1px solid ${getColor('gray20')}`,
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
    color: getColor('gray'),
  },
  active: {
    color: getColor('primary'),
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
    color: `${getColor('gray')}`,
    backgroundColor: getColor('grayBackground'),
    border: `1px solid ${getColor('gray20')}`,
    borderRadius: '50%',
    zIndex: 1,
  },
  active: {
    color: '#FFF',
    backgroundColor: getColor('primary'),
    border: `1px solid ${getColor('primary')}`,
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
    borderTop: `1px solid ${getColor('primary')}`,
  },
}))
