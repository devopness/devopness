import React from 'react'
import Popover from '@material-ui/core/Popover'
import PropTypes from 'prop-types'

import iconLoader from 'app/helpers/iconLoader'

import {
  Container,
  MenuContainer,
  MenuOption,
  Text
} from './styled'

const Dropdown = ({
  id,
  open,
  anchorEl,
  onClose,
  items,
  handleClickItem
}) => {
  return (
    <>
      <Container>
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={onClose}
          PaperProps={{
            style: {
              marginTop: '8px',
              backgroundColor: '#FFF',
              width: '200px',
              borderRadius: '8px',
              boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
            }
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
        >
          <MenuContainer>
            {
              items.map((item, index) => (
                <MenuOption key={`option${index}`} small onClick={() => handleClickItem(item.onClick)} >
                  { item.icon && iconLoader(item.icon, 18)}
                  <Text key={`text${index}`} >{item.label}</Text>
                </MenuOption>
              ))
            }
          </MenuContainer>
        </Popover>
      </Container>
    </>
  )
}

Dropdown.propTypes = {
  id: PropTypes.string,
  open: PropTypes.bool,
  anchorEl: PropTypes.any,
  onClose: PropTypes.func,
  items: PropTypes.array,
  handleClickItem: PropTypes.func,
}

export default Dropdown
