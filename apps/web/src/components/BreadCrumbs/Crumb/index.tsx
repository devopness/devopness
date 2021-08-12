import React, { memo, useCallback, useEffect, useState } from 'react'
import { InjectedProps as PopupStateProps } from 'material-ui-popup-state'

import iconLoader from '../../../helpers/iconLoader'
import Dropdown, { Variation, DropdownOption } from '../../Dropdown'
import { CrumbProps } from '../index'

import {
  Container,
  NodeContent,
  ContentBadge,
  Text,
  ContentIconArrow,
} from './styled'

interface Crumb {
  /**
   * Primary color
   * - changes the border color
   */
  backgroundColorToArrow: string
  /**
   * Size crumbs
   */
  total: number
  /**
   * Index crumb
   */
  index: number
  /**
   * current crumb
   */
  crumbValue: CrumbProps
}

const CrumbContent = ({
  backgroundColorToArrow,
  total,
  index,
  crumbValue,
}: Crumb) => {
  const [crumb, setCrumb] = useState<DropdownOption | CrumbProps>()
  const [isOpenedDropdown, setIsOpenedDropdown] = useState<boolean>(false)

  const handleGetPopupState = (popupState: PopupStateProps) => {
    setIsOpenedDropdown(popupState.isOpen)
  }

  const handleCrumbClicked = useCallback(
    (crumbClicked: DropdownOption) => {
      setCrumb(crumbClicked)
    },
    [crumb]
  )

  useEffect(() => {
    setCrumb(crumbValue)
  }, [crumbValue])

  return (
    <Container
      id="container-crumb"
      className="container-crumb"
      backgroundColorToArrow={backgroundColorToArrow}
      last={total === index + 1}
      zIndex={total - index}
    >
      <NodeContent
        id="node-content"
        className="node-content"
        order={index}
        zIndex={total - index}
        onClick={() => {
          crumbValue.onClick()
        }}
      >
        {crumb?.badge?.bgColor && (
          <ContentBadge
            id="content-badge"
            className="content-badge"
            badgeBgColor={crumb?.badge?.bgColor}
          >
            {crumb.label[0]}
          </ContentBadge>
        )}
        {crumb?.icon?.bgColor && crumb.icon?.name && (
          <ContentBadge
            id="content-icon"
            className="content-icon"
            badgeBgColor={crumb.icon?.bgColor}
          >
            {iconLoader(crumb.icon.name, 14)}
          </ContentBadge>
        )}
        {crumb?.label && (
          <Text id="content-text" className="content-text">
            {crumb.label}
          </Text>
        )}
      </NodeContent>

      {crumbValue.list.length > 0 && (
        <ContentIconArrow
          id="content-icon-arrow"
          className="content-icon-arrow"
          zIndex={total - index}
        >
          <Dropdown
            id="default-dropdown"
            items={crumbValue.list}
            variation={Variation.ClickableContainer}
            buttonProps={{ revertOrientation: true }}
            handleGetPopupState={handleGetPopupState}
            handleOptionClicked={handleCrumbClicked}
            content={
              <span>
                {isOpenedDropdown
                  ? iconLoader('upArrow', 15)
                  : iconLoader('downArrow', 15)}
              </span>
            }
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
          />
        </ContentIconArrow>
      )}
    </Container>
  )
}

export default memo(CrumbContent)
