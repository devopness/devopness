import { forwardRef } from 'react'
import { FlexContainer, Tooltip } from '@devopness/ui-react'
import { Divider } from '@mui/material'
import type { NavigateFn } from '@tanstack/react-router'
import { IconLoader } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

import { ActionButtons, CrudButtons, SubMenuButtons } from '.'
import type { SubmenuButtonsProps, SubMenuProps } from '.'
import { ButtonsWrapperDesktop, HelpButtonWrapper } from './styled'

type ButtonDesktopProps = {
  navigateButtons: SubMenuProps['navigateButtons']
  isShowActionsDivider: boolean
  isShowCrudDivider?: boolean
  handleClick: () => void
  navigate: NavigateFn
} & SubmenuButtonsProps

export const DesktopButtons = forwardRef<HTMLDivElement, ButtonDesktopProps>(
  (
    {
      navigateButtons,
      isShowActionsDivider,
      handleClick,
      isShowCrudDivider,
      navigate,
      ...buttonGroupProps
    },
    ref
  ) => (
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
      <ActionButtons
        {...buttonGroupProps}
        navigate={navigate}
      />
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
      <HelpButtonWrapper
        id="simple-popover"
        ref={ref}
      >
        <FlexContainer
          justify="center"
          align="center"
        >
          <Tooltip title="Help">
            <IconLoader
              accessorName="help"
              size={28}
              color={getColor('purple.800')}
              onClick={handleClick}
              buttonType="borderless"
            />
          </Tooltip>
        </FlexContainer>
      </HelpButtonWrapper>
    </ButtonsWrapperDesktop>
  )
)
