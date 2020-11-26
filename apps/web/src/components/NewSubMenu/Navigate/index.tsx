import React, { Fragment, memo, useCallback, useEffect } from 'react'
import { InjectedProps as PopupStateProps } from 'material-ui-popup-state';

import iconLoader from '../../../app/helpers/iconLoader'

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
}

interface NavigateProps {
  index: number;
  listSize: number;
  navigateOption: NavigateOptionProps;
}

const Navigate = ({
  index,
  listSize,
  navigateOption
}: NavigateProps) => {
  const [optionSelected, setOptionSelected] = useState<string>()
  const [isOpenedDropdown, setIsOpenedDropdown] = useState<boolean>(false)
  const [hasOptions, setHasOptions] = useState<boolean>(false)

  const handleGetPopupState = (popupState: PopupStateProps) => {
    setIsOpenedDropdown(popupState.isOpen)
  }

  const handleNavigateContent = useCallback(() => (
    <NavigateContent breakNavigate={((index + 1) < listSize)}>
      <Tooltip
        styles={null}
        disabled={false}
        title={optionSelected}
        simpleText
        onlyWithEllipsisPoints
      >
        <NavigateText
          selected={isOpenedDropdown || ((index + 1) < listSize)}
          last={(listSize === (index + 1))}
        >
          {optionSelected}
        </NavigateText>
      </Tooltip>
      {
        hasOptions &&
        <NavigateIcon>
          {
            isOpenedDropdown
              ? iconLoader('upArrow', 20)
              : iconLoader('downArrow', 20)
          }
        </NavigateIcon>
      }
    </NavigateContent>
  ), [isOpenedDropdown, optionSelected])

  const handleOptionClicked = useCallback((itemClicked: DropdownOption) => {
    setOptionSelected(itemClicked?.label)
  }, [optionSelected])

  useEffect(() => {
    setOptionSelected(navigateOption.label)
    setHasOptions(navigateOption.list.length > 0)
  }, [navigateOption])

  return (
    <Fragment>
      {
        hasOptions
          ? <Dropdown
            id={`dropdown${index}`}
            key={`dropdown${index}`}
            variation={Variation.ClickableContainer}
            items={navigateOption.list}
            handleGetPopupState={handleGetPopupState}
            handleOptionClicked={handleOptionClicked}
            content={handleNavigateContent()}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            buttonProps={{ revertOrientation: true }}
          />
          : handleNavigateContent()
      }
    </Fragment>
  )
}

export default memo(Navigate)
