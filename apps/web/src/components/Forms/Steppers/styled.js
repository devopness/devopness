import styled from 'styled-components'
import { makeStyles, withStyles } from '@material-ui/core/styles'
import StepperCore from '@material-ui/core/Stepper'
import StepLabelCore from '@material-ui/core/StepLabel'

import { getPropsColor } from 'app/helpers/theme'

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-column-gap: 30px;
  grid-row-gap: 30px;

  height: calc(100vh - 192px);
  margin-top: 42px;
  margin-left: 30px;
  margin-right: 30px;
`

export const WrapperContent = styled.section`
  grid-column: 4 / 10;
  background: ${({ styles }) => styles && styles.bgWrapperContent && styles.bgWrapperContent};
  height: ${({ styles }) => styles && styles.height && styles.height}px;
`

export const Button = styled.button`
  display: flex;
  align-items: center;
  outline: none;
  cursor: pointer;
  padding: ${props => props.small || props.type === 'borderless' ? '5px 15px' : '8px 22px'};
  margin: 0;
  z-index: 5;
  border-radius: 25px;
  font-family: 'Roboto', sans-serif;
  text-transform: uppercase;
  height: ${props => props.btnForm ? '34px' : 'auto'};
  font-size: ${props => props.small ? 13 : 18}px;
  font-weight: ${props => props.small ? 400 : 500};
  border-style: ${props => props.type === 'borderless' ? 'none' : 'solid'};
  border-width: ${props => props.small ? 1 : 2}px;
  border-color: ${props => props.type === 'outlined' ? '#dfe6ff' : getPropsColor(props.color)};
  color: ${props => props.type ? getPropsColor(props.color) : 'white'};
  background-color: ${props => props.type ? props.type === 'borderless' ? 'transparent' : 'white' : getPropsColor(props.color)};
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
  grid-template-columns: repeat(6, 1fr);
  grid-column-gap: 30px;

  margin-top: 42px;
`

export const BackButtons = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;

  grid-column: 1 / 2;
`

export const FirstNextButton = styled.div`
  grid-column: 5 / 6;
`

export const SecondNextButton = styled.div`
  grid-column: 6 / 7;
`

export const Stepper = withStyles({
  root: {
    border: 0,
    borderBottom: '1px solid #E3E8F9',
    color: '#FFF',
    backgroundColor: '#FFF',
    minHeight: 0,
    padding: 0,
    margin: 0
  },
  horizontal: {
    alignItems: 'flex-start'
  }
})(StepperCore)

export const StepLabel = styled(StepLabelCore)`
  .MuiStepLabel-label.MuiStepLabel-alternativeLabel {
    margin-top: 5px;
  }
`

export const useStylesMain = makeStyles((theme) => ({
  root: {
    width: '100%',
  },
  labelContainer: {
    lineHeight: 1,
    letterSpacing: 0,
    fontWeight: 'normal',
    fontSize: '11px',
    color: '#abb4c5',
  },
  active: {
    color: '#786EFD',
  }
}))

export const useStyleStepIconStyles = makeStyles({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    fontFamily: 'Roboto',
    fontSize: 11,
    width: 11,
    height: 11,
    margin: 0,
    padding: 0,
    color: '#abb4c5',
    backgroundColor: '#F5F6FF',
    border: '1px solid #E3E8F9',
    borderRadius: '50%',
    zIndex: 1,
  },
  active: {
    color: '#FFF',
    backgroundColor: '#786EFD',
    border: '1px solid #786EFD',
    fontWeight: 'normal'
  }
})

export const useStylesStep = makeStyles((theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    border: 0,
    borderTop: '1px solid #E3E8F9',
    width: '100%',
    height: '100%',
    fontSize: 11,
    margin: 0,
    padding: 0,
    paddingTop: 6,
    paddingBottom: 8,
    paddingLeft: 15,
    paddingRight: 15
  },
  active: {
    borderTop: '1px solid #786EFD',
  },
}))
