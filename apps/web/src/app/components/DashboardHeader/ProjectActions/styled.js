import styled from 'styled-components'
import Grid from '@material-ui/core/Grid'

export const GridContainer = styled(Grid)`
  & > div {
    display: flex;
    flex-direction: column;
  }

  button {
    width: 100%;
  }
`
