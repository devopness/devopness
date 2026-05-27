import React from 'react'
import { IconButton, Tooltip } from '@devopness/ui-react'
import { Divider } from '@mui/material'
import type { NavigateFn } from '@tanstack/react-router'
import { getColor } from 'src/helpers/theme'

import { ActionButtons, CrudButtons, SubMenuButtons } from '.'
import type { SubmenuButtonsProps, SubMenuProps } from '.'
import { ButtonsWrapperDesktop, HelpButtonWrapper } from './styled'

type ButtonDesktopProps = {
  navigateButtons: SubMenuProps['navigateButtons']
  isShowActionsDivider: boolean
  isShowCrudDivider?: boolean
  handleClick: (event: React.MouseEvent<HTMLElement>) => void
  navigate: NavigateFn
} & SubmenuButtonsProps

export const DesktopButtons = ({
  navigateButtons,
  isShowActionsDivider,
  handleClick,
  isShowCrudDivider,
  navigate,
  ...buttonGroupProps
}: ButtonDesktopProps) => (
  <ButtonsWrapperDesktop>
    <SubMenuButtons data={navigateButtons} />
    {isShowActionsDivider && (
      <Divider
        orientation="vertical"
        flexItem
        color={getColor('slate.300')}
        style={{
          marginLeft: '10px',
          marginRight: '10px',
        }}
      />
    )}
    <ActionButtons {...buttonGroupProps} />
    {isShowCrudDivider && (
      <Divider
        orientation="vertical"
        flexItem
        color={getColor('slate.300')}
        style={{
          marginLeft: '10px',
          marginRight: '10px',
        }}
      />
    )}
    <CrudButtons
      {...buttonGroupProps}
      navigate={navigate}
    />
    <HelpButtonWrapper id="simple-popover">
      <Tooltip title="Help">
        <IconButton
          variant="ghost"
          name="help"
          color="purple.800"
          size={24}
          onClick={handleClick}
          aria-label="Help"
        />
      </Tooltip>
    </HelpButtonWrapper>
  </ButtonsWrapperDesktop>
)
