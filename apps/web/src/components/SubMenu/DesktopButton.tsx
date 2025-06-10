import {forwardRef } from 'react'

import { Divider } from '@material-ui/core'

import { ActionButtons, CrudButtons, SubMenuButtons   } from '.'
import type {SubmenuButtonsProps, SubMenuProps} from '.';
import {
  ButtonsWrapperDesktop,
  HelpButtonWrapper,
} from './styled'
// eslint-disable-next-line no-restricted-imports
import { ButtonType } from 'src/components/Button'
import FlexContainer from 'src/components/Container/Flex'
// eslint-disable-next-line no-restricted-imports
import Tooltip from 'src/components/Tooltip'
import { IconLoader } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

type ButtonDesktopProps = {
  navigateButtons: SubMenuProps['navigateButtons']
  isShowActionsDivider: boolean
  isShowCrudDivider?: boolean
  handleClick: () => void
} & SubmenuButtonsProps

export const DesktopButtons = forwardRef<HTMLDivElement, ButtonDesktopProps>(
  ({ navigateButtons, isShowActionsDivider, handleClick, isShowCrudDivider, ...buttonGroupProps }, ref) => (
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
        <CrudButtons {...buttonGroupProps} />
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
                buttonType={ButtonType.Borderless}
              />
            </Tooltip>
          </FlexContainer>
        </HelpButtonWrapper>
      </ButtonsWrapperDesktop>
    )
);
