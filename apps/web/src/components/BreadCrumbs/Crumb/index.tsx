import React, { memo, useCallback, useEffect, useState } from 'react'
import { InjectedProps as PopupStateProps } from 'material-ui-popup-state';

import iconLoader from '../../../app/helpers/iconLoader'
import Dropdown, { Variation, DropdownOption } from '../../Dropdown'
import { Crumb } from '../'

import {
  Container,
  NodeContent,
  ContentBadge,
  Text,
  ContentIconArrow
} from './styled'

interface CrumbProps {
  /**
   * Primary color
   * - changes the border color
   */
  primaryColor?: string;
  /**
   * Size crumbs
   */
  total: number;
  /**
   * Index crumb
   */
  index: number;
  /**
   * current crumb
   */
  crumbValue: Crumb;
}

const Crumb = ({ primaryColor, total, index, crumbValue }: CrumbProps) => {
  const [crumb, setCrumb] = useState<DropdownOption>()
  const [isOpenedDropdown, setIsOpenedDropdown] = useState<boolean>(false)

  const handleGetPopupState = (popupState: PopupStateProps) => {
    setIsOpenedDropdown(popupState.isOpen)
  }

  const handleCrumbClicked = useCallback((crumbClicked: DropdownOption) => {
    setCrumb(crumbClicked)
  }, [])

  useEffect(() => {
    setCrumb({ label: crumbValue.label })
  }, [])

  return (
    <Container
      id="container-crumb"
      className="container-crumb"
      primaryColor={primaryColor}
      last={total === (index + 1)}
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
        {
          crumb?.badge &&
          <ContentBadge
            id="content-badge"
            className="content-badge"
            badgeBgColor={crumb?.badgeBgColor}
          >
            {crumb.label[0]}
          </ContentBadge>
        }
        {
          crumb?.icon &&
          <ContentBadge
            id="content-icon"
            className="content-icon"
            badgeBgColor={crumb?.iconBgColor}
          >
            {iconLoader(crumb?.icon, 14)}
          </ContentBadge>
        }
        {
          crumb?.label &&
          <Text id="content-text" className="content-text">
            {crumb?.label}
          </Text>
        }
      </NodeContent>

      {
        (crumbValue.list.length > 0) &&
        <ContentIconArrow
          id="content-icon-arrow"
          className="content-icon-arrow"
          zIndex={total - index}
        >
          <Dropdown
            id='default-dropdown'
            items={crumbValue.list}
            variation={Variation.ClickableContainer}
            buttonProps={{ revertOrientation: true }}
            handleGetPopupState={handleGetPopupState}
            handleOptionClicked={handleCrumbClicked}
            content={
              <span>
                {isOpenedDropdown ? iconLoader('upArrow', 15) : iconLoader('downArrow', 15)}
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
      }
    </Container>
  )
}


export default memo(Crumb)
