import React, { memo } from 'react'
import Popover, { PopoverOrigin } from '@material-ui/core/Popover'

import PopupState, {
  bindTrigger,
  bindPopover,
  InjectedProps as PopupStateProps
} from 'material-ui-popup-state';

import iconLoader from '../../app/helpers/iconLoader'

import Button, { ButtonProps } from '../Button'

import {
  MenuContainer,
  MenuOption,
  Text,
  ClickableContainer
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

export enum Variation {
  DefaultButton = 'defaultButton',
  ClickableContainer = 'clickableContainer',
}

interface DropdownProps {
  /**
   * The id attribute is used to identify the element that activated the component.
   * */
  id: string;
  /**
   * Options listed in the component.
   * */
  items?: DropdownOption[];
  /**
   * Variation of trigger elements.
   * */
  variation: Variation;
  /**
   * Button label will be clicked when using the 'DefaultButton' variation.
   * Default value: 'Open Popover'
   * */
  label?: string;
  /**
   * Element that will be clicked when using the 'ClickableContainer' variation.
   */
  content?: React.ReactNode;
  /**
   * This is the point on the anchor where the popover's
   * `anchorEl` will attach to. This is not used when the
   * anchorReference is 'anchorPosition'.
   *
   * Options:
   * vertical: [top, center, bottom];
   * horizontal: [left, center, right].
   */
  anchorOrigin?: PopoverOrigin;
  /**
   * This is the point on the popover which
   * will attach to the anchor's origin.
   *
   * Options:
   * vertical: [top, center, bottom, x(px)];
   * horizontal: [left, center, right, x(px)].
   */
  transformOrigin?: PopoverOrigin;
  /**
   * Modify the button style from its available properties.
   * */
  buttonProps?: ButtonProps;
}

const Dropdown = (props: DropdownProps) => {
  const dropdownRef = React.createRef()

  const handleContentOpenAction = (popupTrigger: any, popupState: PopupStateProps) => {
    if (props.variation === Variation.DefaultButton) {
      return <Button
        noMargin
        typeSize='medium'
        icon={popupState.isOpen ? 'upArrow' : 'downArrow'}
        {...props?.buttonProps}
        {...popupTrigger}
      >
        {props?.label?.length ? props.label : 'Open Popover'}
      </Button>
    } else if (props.variation === Variation.ClickableContainer) {
      return <ClickableContainer {...popupTrigger}>{props?.content}</ClickableContainer>
    }
  }

  return (
    <PopupState variant="popover" popupId="demo-popup-popover">
      {
        (popupState: PopupStateProps) => {
          const popupTrigger = { ...bindTrigger(popupState) }
          return (
            <div>
              {handleContentOpenAction(popupTrigger, popupState)}
              <Popover
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                PaperProps={{
                  style: {
                    marginTop: '8px',
                    backgroundColor: '#FFF',
                    width: '200px',
                    borderRadius: '8px',
                    boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
                  }
                }}
                {...bindPopover(popupState)}
                {...props}
              >
                {
                  props.items &&
                  <MenuContainer>
                    {
                      props.items?.map((option: DropdownOption, index: number) => (
                        <MenuOption
                          key={`option${index}`}
                          onClick={() => {
                            option?.onClick && option.onClick()
                            popupState.close()
                          }}
                        >
                          {option?.icon && iconLoader(option.icon, 18)}
                          <Text key={`text${index}`} className='translate'>{option.label}</Text>
                        </MenuOption>
                      ))
                    }
                  </MenuContainer>
                }
              </Popover>
            </div>
          )
        }
      }
    </PopupState>
  );
}

export default memo(Dropdown)
