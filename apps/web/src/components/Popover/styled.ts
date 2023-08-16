import { Popover, styled } from '@material-ui/core'

const Container = styled(Popover)({
  '& .MuiPopover-paper': {
    background: '#ffffff',
    marginTop: '10px',
    padding: '15px 24px 15px 24px',
    height: '494px',
    width: '359px',
    'border-radius': '8px',
    'box-shadow': 'rgba(0, 0, 0, 0.15) 0px 0px 30px 0px',
  },
})

const Header = styled('div')({
  display: 'flex',
  width: '100%',
  'justify-content': 'end',
  'align-items': 'center',
  'margin-bottom': '5px',
})

export { Container, Header }
