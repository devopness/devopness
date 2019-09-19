import styled from 'styled-components'
import { CircularProgressbar as ProgressBar } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

export const ProgressBarContainer = styled.div`
  position: relative;
  height: 200px;

  & > img {
    width: 185px;
    padding: 0;
  }
`

export const CircularProgressBar = styled(ProgressBar)`
  width: 200px;
  height: 200px;
  margin-bottom: -200px;
`
