import styled from 'styled-components'
import { CircularProgressbar as ProgressBar } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

export const ProgressBarContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 430px;
`

export const CircularProgressBar = styled(ProgressBar)`
  width: 200px;
  height: 200px;
  top: 5px;
  right: 50%;
  position: absolute;
  transform: translateX(50%);
`

export const Img = styled.img`
  &&& {
    right: 50%;
    position: absolute;
    transform: translateX(50%);
    margin-top: 15px;
    width: 180px;
    height: 180px;
  }
`
