import React, { Fragment, useMemo } from 'react'

import type { ButtonProps } from '../Button'
import Button from '../Button'
import type { DropdownOption } from '../Dropdown'
import Dropdown, { Variation } from '../Dropdown'
import Tooltip from '../Tooltip'
import type { NavigateOptionProps } from './Navigate'
import Navigate from './Navigate'
import {
  Container,
  NavigateWrapper,
  ButtonsWrapper,
  TooltipButtonWrapper,
  HelpButtonWrapper,
} from './styled'
import FlexContainer from 'src/components/Container/Flex'
import Link from 'src/components/Link'
import { Analytics } from 'src/helpers/Analytics'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import iconLoader from 'src/helpers/iconLoader'
import { buildHelpLinkFromUrl } from 'src/helpers/pageHelpUrl'
import { getColor } from 'src/helpers/theme'
import { isDefined } from 'src/utils/type-guards'

enum SubMenuButtonType {
  Link = 'link',
  Dialog = 'dialog',
  Dropdown = 'dropdown',
}

interface SubMenuButtonProps extends ButtonProps {
  /**
   * Supported action types
   * */
  typeAction: SubMenuButtonType
  /**
   * Button description
   */
  label?: string | JSX.Element
  /**
   * Action type: dropdown
   * Navigation options available from the drop-down menu
   */
  list?: DropdownOption[]
  /**
   * Display control
   */
  notAppear?: boolean
  hideDropdownIcon?: boolean
  tooltip?: { value: string }
}

interface SubMenuProps {
  /**
   * Navigation crumbs
   */
  navigateCrumbs?: NavigateOptionProps[]
  /**
   * Navigation buttons
   */
  navigateButtons?: SubMenuButtonProps[]
}

function SubMenuButtons({ data }: { data: SubMenuButtonProps[] | undefined }) {
  const createButton = (props: SubMenuButtonProps, index: number) => {
    const {
      onClick,
      label,
      typeAction,
      list,
      notAppear,
      hideDropdownIcon,
      ...restProps
    } = props
    const tooltipValue = restProps?.tooltip?.value ?? restProps?.title
    if (notAppear) {
      return <Fragment />
    }

    switch (typeAction) {
      case 'dropdown':
        return (
          <TooltipButtonWrapper
            cursor={restProps.disabled ? 'not-allowed' : 'auto'}
            margin="0 0 0 15px"
          >
            <Dropdown
              tooltip={restProps.tooltip}
              id={`dropdown_submenu${index}`}
              key={`dropdown_submenu${index}`}
              variation={Variation.DefaultButton}
              label={label}
              items={list}
              hideDropdownIcon={hideDropdownIcon}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              buttonProps={{
                revertOrientation: true,
                ...restProps,
              }}
            />
          </TooltipButtonWrapper>
        )
      default:
        return (
          <ConditionalWrapper
            condition={!!tooltipValue}
            wrapper={(children) => (
              <Tooltip
                title={tooltipValue as string}
                style={{ marginLeft: '15px' }}
              >
                {children}
              </Tooltip>
            )}
          >
            <TooltipButtonWrapper
              cursor={restProps.disabled ? 'not-allowed' : 'auto'}
              margin={tooltipValue ? 'auto' : '0 0 0 15px'}
            >
              <Button
                id={`button_submenu_${index}`}
                key={`button_submenu_${index}`}
                noMargin
                onClick={onClick}
                typeSize="medium"
                noPointerEvents={!!tooltipValue}
                {...restProps}
              >
                {label}
              </Button>
            </TooltipButtonWrapper>
          </ConditionalWrapper>
        )
    }
  }

  const generatedButtons = useMemo(
    () => data?.map((button, index) => createButton(button, index)),
    [
      data,
    ]
  )

  if (!isDefined(generatedButtons)) return <Fragment />

  return <>{...generatedButtons}</>
}

function SubMenu({ navigateCrumbs, navigateButtons }: SubMenuProps) {
  return (
    <Container>
      <NavigateWrapper>
        {navigateCrumbs &&
          navigateCrumbs.map(
            (navigateOption: NavigateOptionProps, index: number) => (
              <Navigate
                key={navigateOption.label}
                isLastNavigate={index + 1 === navigateCrumbs.length}
                navigateOption={navigateOption}
              />
            )
          )}
      </NavigateWrapper>
      <ButtonsWrapper>
        <SubMenuButtons data={navigateButtons} />
        <HelpButtonWrapper>
          <FlexContainer justify="center" align="center">
            <Link
              target="_blank"
              isExternalUrl
              to={buildHelpLinkFromUrl()}
              onClick={() =>
                Analytics.trackActionEvent('Help button clicked', {
                  page_name: document.title.replace(' - Devopness', ''),
                })
              }
              style={{ margin: '0', fontSize: '0' }}
            >
              {iconLoader('help', 28, getColor('tailwind.purple.DEFAULT'))}
            </Link>
          </FlexContainer>
        </HelpButtonWrapper>
      </ButtonsWrapper>
    </Container>
  )
}

export default SubMenu

export type { SubMenuButtonProps }

export { SubMenuButtonType }
