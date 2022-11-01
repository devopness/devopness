import React, { useCallback, useEffect, useMemo, useState } from 'react'

import { PopoverOrigin } from '@material-ui/core'
import { InjectedProps as PopupStateProps } from 'material-ui-popup-state'

import Tooltip from '../../../components/Tooltip'
import iconLoader from '../../../helpers/iconLoader'
import Dropdown, { DropdownOption, Variation } from '../../Dropdown'
import { NavigateContent, NavigateText, NavigateIcon } from './styled'

export interface NavigateOptionProps {
  label: string
  list: DropdownOption[]
  onClick?: Function
}

interface NavigateProps {
  /**
   * Boolean indicates that it is the last navigation
   */
  isLastNavigate: boolean
  /**
   * Navigate option
   */
  navigateOption: NavigateOptionProps
}

const ANCHOR_ORIGIN: PopoverOrigin = { vertical: 'bottom', horizontal: 'left' }
const BUTTON_PROPS = { revertOrientation: true }

const Navigate = ({ isLastNavigate, navigateOption }: NavigateProps) => {
  const [optionSelected, setOptionSelected] = useState<string>('')
  const [isOpenedDropdown, setIsOpenedDropdown] = useState<boolean>(false)
  const [hasOptions, setHasOptions] = useState<boolean>(false)

  const IconArrowPositionMemoized = useMemo(() => {
    const icon: string = isOpenedDropdown ? 'upArrow' : 'downArrow'
    return iconLoader(icon, 15)
  }, [isOpenedDropdown])

  const handleOptionClicked = useCallback((itemClicked: DropdownOption) => {
    setOptionSelected(itemClicked?.label || '')
  }, [])

  const handleGetPopupState = useCallback(
    (popupState: PopupStateProps): void => {
      setIsOpenedDropdown(popupState.isOpen)
    },
    []
  )

  useEffect((): void => {
    setOptionSelected(navigateOption.label)
    setHasOptions(navigateOption.list.length > 0)
  }, [navigateOption])

  return (
    <NavigateContent
      breakNavigate={!isLastNavigate}
      cursorPointer={!!navigateOption.onClick}
    >
      <Tooltip title={optionSelected} enableOnlyWithEllipsisPoints>
        <NavigateText
          selected={isOpenedDropdown || !isLastNavigate}
          last={isLastNavigate}
          onClick={() => navigateOption.onClick?.()}
        >
          {optionSelected}
        </NavigateText>
      </Tooltip>
      {hasOptions && (
        <Dropdown
          id={`dropdown${navigateOption.label}`}
          key={`dropdown${navigateOption.label}`}
          variation={Variation.ClickableContainer}
          items={navigateOption.list}
          handleGetPopupState={handleGetPopupState}
          handleOptionClicked={handleOptionClicked}
          content={<NavigateIcon>{IconArrowPositionMemoized}</NavigateIcon>}
          anchorOrigin={ANCHOR_ORIGIN}
          buttonProps={BUTTON_PROPS}
        />
      )}
    </NavigateContent>
  )
}

export default Navigate
