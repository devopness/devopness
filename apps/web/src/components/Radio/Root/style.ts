import { FormLabel } from '@material-ui/core'
import { styled } from '@mui/material/styles'

const Label = styled(FormLabel)`
  color: #2e364e;
  font-family: Roboto;
  font-size: 13px;
  font-style: normal;
  font-weight: 500;
  line-height: 14.95px;

  // This is workaround for MUI Bug, more info in this issue https://github.com/mui/material-ui/issues/32132
  &.Mui-focused {
    color: #2e364e;
  }
`

export { Label }
