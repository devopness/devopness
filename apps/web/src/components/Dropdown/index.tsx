import React from 'react'
import Popover, { PopoverProps } from '@material-ui/core/Popover'

import iconLoader from '../../app/helpers/iconLoader'

import {
  Container,
  MenuContainer,
  MenuOption,
  Text
} from './styled'

export type DropdownOption = {
  /**
   * Icon of the option.
   * */
  icon?: string;
  /**
   * Description of the option.
   * */
  label: string;
  /**
   * Callback is triggered when the option is clicked.
   * */
  onClick?: Function;
}

export interface DropdownProps extends PopoverProps {
  /**
   * The id attribute is used to identify the element that activated the component.
   * */
  id: string;
  /**
   * Options listed in the component.
   * */
  items?: DropdownOption[];
  /**
   * Callback fired when the component requests to be closed.
   * */
  onClose: Function | any;
}

const Dropdown = (props: DropdownProps) => {
  return (
    <Container>
      <Popover
        PaperProps={{
          style: {
            marginTop: '8px',
            backgroundColor: '#FFF',
            width: '200px',
            borderRadius: '8px',
            boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
          }
        }}
        {...props}
      >
        {
          props.items &&
          <MenuContainer>
            {
              props.items.map((option, index: number) => (
                <MenuOption
                  key={`option${index}`}
                  onClick={() => {
                    if (option?.onClick) {
                      option.onClick()
                      props.onClose()
                    }
                  }}
                >
                  {option?.icon && iconLoader(option.icon, 18)}
                  <Text key={`text${index}`}>{option.label}</Text>
                </MenuOption>
              ))
            }
          </MenuContainer>
        }
      </Popover>
    </Container>
  )
}

export default Dropdown
