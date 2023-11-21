import React, { useCallback, useEffect, useMemo, useState } from 'react'

import type { PopoverOrigin } from '@material-ui/core'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'

import Tooltip from '../../../components/Tooltip'
import iconLoader from '../../../helpers/iconLoader'
import type { DropdownOption } from '../../Dropdown'
import Dropdown, { Variation } from '../../Dropdown'
import { NavigateContent, NavigateText, NavigateIcon } from './styled'
import Link from 'src/components/Link'

export interface NavigateOptionProps {
  label: string
  list: DropdownOption[]
  onClick?: Function
  link?: {
    url: string
  }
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
  const [
    optionSelected,
    setOptionSelected,
  ] = useState<string>('')
  const [
    isOpenedDropdown,
    setIsOpenedDropdown,
  ] = useState<boolean>(false)
  const [
    hasOptions,
    setHasOptions,
  ] = useState<boolean>(false)
  const [
    isTooltipOpen,
    setIsTooltipOpen,
  ] = useState<boolean>(false)

  const IconArrowPositionMemoized = useMemo(() => {
    const icon = isOpenedDropdown ? 'upArrow' : 'downArrow'
    return iconLoader(icon, 15)
  }, [
    isOpenedDropdown,
  ])

  const handleOptionClicked = useCallback((itemClicked: DropdownOption) => {
    setOptionSelected(itemClicked?.label || '')
  }, [])

  const handleGetPopupState = useCallback(
    (popupState: PopupStateProps): void => {
      setIsOpenedDropdown(popupState.isOpen)
    },
    []
  )

  useEffect(() => {
    if (isTooltipOpen && isOpenedDropdown) {
      setIsTooltipOpen(false)
    }
  }, [
    isTooltipOpen,
    setIsTooltipOpen,
    isOpenedDropdown,
  ])

  useEffect((): void => {
    setOptionSelected(navigateOption.label)
    setHasOptions(navigateOption.list.length > 0)
  }, [
    navigateOption,
  ])

  useEffect((): void => {
    isOpenedDropdown && setIsTooltipOpen(false)
  }, [
    isOpenedDropdown,
  ])
  return (
    <NavigateContent
      breakNavigate={!isLastNavigate}
      cursorPointer={!!navigateOption.onClick}
    >
      <Tooltip
        title={optionSelected}
        enableOnlyWithEllipsisPoints
      >
        {navigateOption?.link ? (
          <>
            <Link
              to={navigateOption?.link.url}
              color="tailwind.blue.950"
              fontSize="14px"
              fontWeight={isLastNavigate ? 'bold' : 'normal'}
              isExternalUrl={false}
            >
              {optionSelected}
            </Link>
          </>
        ) : (
          <NavigateText
            selected={isOpenedDropdown || !isLastNavigate}
            last={isLastNavigate}
            onClick={() => navigateOption.onClick?.()}
          >
            {optionSelected}
          </NavigateText>
        )}
      </Tooltip>
      {hasOptions && (
        <Tooltip
          title="Resource options"
          open={isTooltipOpen}
          onMouseEnter={() => setIsTooltipOpen(true)}
          onMouseLeave={() => setIsTooltipOpen(false)}
        >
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
        </Tooltip>
      )}
    </NavigateContent>
  )
}

export default Navigate
