import React, { Fragment, useCallback, useEffect, useMemo } from 'react'
import { InjectedProps as PopupStateProps } from 'material-ui-popup-state';

import iconLoader from '../../../helpers/iconLoader'

import Tooltip from '../../../app/components/core/Tooltip'
import Dropdown, { DropdownOption, Variation } from '../../Dropdown'

import {
  NavigateContent,
  NavigateText,
  NavigateIcon,
} from './styled'
import { useState } from 'react'

export interface NavigateOptionProps {
  label: string;
  list: DropdownOption[];
  onClick?: Function;
}

interface NavigateProps {
  /**
   * Crumb index
   */
  index: number;
  /**
   * Boolean indicates that it is the last navigation
   */
  isLastNavigate: boolean;
  /**
   * Navigate option
   */
  navigateOption: NavigateOptionProps;
}

const Navigate = ({ index, isLastNavigate, navigateOption }: NavigateProps) => {
  const [optionSelected, setOptionSelected] = useState<string>('')
  const [isOpenedDropdown, setIsOpenedDropdown] = useState<boolean>(false)
  const [hasOptions, setHasOptions] = useState<boolean>(false)

  const iconArrowPosition: JSX.Element = useMemo(() => {
    const icon: string = isOpenedDropdown ? 'upArrow' : 'downArrow'
    return iconLoader(icon, 20)
  }, [isOpenedDropdown])

  const handleOptionClicked = useCallback((itemClicked: DropdownOption) => {
    setOptionSelected(itemClicked?.label)
  }, [optionSelected])

  const handleGetPopupState = useCallback((popupState: PopupStateProps): void => {
    setIsOpenedDropdown(popupState.isOpen)
  }, [isOpenedDropdown])

  useEffect((): void => {
    setOptionSelected(navigateOption.label)
    setHasOptions(navigateOption.list.length > 0)
  }, [navigateOption])

  return (
    <NavigateContent breakNavigate={!isLastNavigate}>
      <Tooltip
        styles={null}
        disabled={false}
        title={optionSelected}
        simpleText
        onlyWithEllipsisPoints
      >
        <NavigateText
          selected={isOpenedDropdown || !isLastNavigate}
          last={isLastNavigate}
          onClick={() => {
            navigateOption?.onClick && navigateOption.onClick()
          }}
        >
          {optionSelected}
        </NavigateText>
      </Tooltip>
      {
        hasOptions &&
        <Dropdown
          id={`dropdown${index}`}
          key={`dropdown${index}`}
          variation={Variation.ClickableContainer}
          items={navigateOption.list}
          handleGetPopupState={handleGetPopupState}
          handleOptionClicked={handleOptionClicked}
          content={<NavigateIcon>{iconArrowPosition}</NavigateIcon>}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          buttonProps={{ revertOrientation: true }}
        />
      }
    </NavigateContent>
  )
}

export default Navigate
