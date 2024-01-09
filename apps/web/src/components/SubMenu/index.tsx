import React, { Fragment, useMemo } from 'react'

import { Divider } from '@material-ui/core'

import type { ButtonProps } from '../Button'
import Button, { ButtonType } from '../Button'
import type { DropdownOption } from '../Dropdown'
import Dropdown, { Variation } from '../Dropdown'
import { Popover } from '../Popover'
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
import { Analytics } from 'src/helpers/Analytics'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { IconLoader } from 'src/helpers/iconLoader'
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
   *
   * @deprecated use settings, edit, remove props instead
   */
  navigateButtons?: SubMenuButtonProps[]
  /**
   * URL to load help docs
   */
  helpLink: string
  navigateCallback?: (pathname: string) => void
  // navigateButtons control props
  settings?: {
    pipelines?: boolean
    linked_resources?: boolean
    configuration_files?: boolean
    variables?: boolean
    errors?: {
      message: string
    }
  }
  edit?: {
    enable?: boolean
    errors?: {
      message: string
    }
  }
  remove?: {
    enable?: boolean
    errors?: {
      message: string
    }
  }
}

/**
 * TODO: Remove this function if it remains after DVN-1789
 * @see {@link https://devopness.atlassian.net/browse/DVN-1789}
 *
 * @deprecated use boolean pattern instead
 */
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
            padding="0 0 0 15px"
          >
            <Dropdown
              tooltip={restProps.tooltip}
              id={`dropdown_submenu${index}`}
              key={`dropdown_submenu${index}`}
              variation={Variation.DefaultButton}
              label={label}
              items={list}
              hideLabel={!label}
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
              padding={tooltipValue ? 'auto' : '0 0 0 15px'}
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

function CrudButtons({
  navigateCallback = () => null,
  ...navigateButtons
}: Omit<SubMenuProps, 'navigateCrumbs' | 'navigateButtons' | 'helpLink'>) {
  return (
    <>
      {(isDefined(navigateButtons.settings) ||
        (isDefined(navigateButtons.edit) && navigateButtons.edit.enable) ||
        (isDefined(navigateButtons.remove) &&
          navigateButtons.remove.enable)) && (
        <Divider
          orientation="vertical"
          flexItem
          color={getColor('tailwind.gray.250')}
          style={{
            margin: '0 0 0 10px',
          }}
        />
      )}
      {isDefined(navigateButtons.settings) && (
        <ConditionalWrapper
          condition={isDefined(navigateButtons.settings.errors)}
          wrapper={(children) => (
            <Tooltip
              title={
                (isDefined(navigateButtons.settings) &&
                  navigateButtons.settings.errors?.message) ||
                ''
              }
              style={{ paddingLeft: '15px' }}
            >
              {children}
            </Tooltip>
          )}
        >
          <TooltipButtonWrapper
            {...(isDefined(navigateButtons.settings.errors)
              ? {
                  cursor: 'not-allowed',
                  padding: 'auto',
                }
              : {
                  cursor: 'auto',
                  padding: '0 0 0 15px',
                })}
          >
            <Dropdown
              id="dropdown_submenu_settings"
              label="settings"
              hideLabel
              variation={Variation.DefaultButton}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              buttonProps={{
                revertOrientation: true,
                noPadding: true,
                buttonType: ButtonType.Borderless,
                icon: 'config',
                color: getColor('tailwind.gray.400'),
                disabled:
                  isDefined(navigateButtons.settings.errors) ||
                  Object.keys(navigateButtons.settings).length === 0,
              }}
              items={(
                [
                  {
                    key: 'pipelines',
                    label: 'Pipelines',
                    onClick: () => navigateCallback('pipelines'),
                  },
                  {
                    key: 'linked_resources',
                    label: 'Linked resources',
                    onClick: () => navigateCallback('linked-resources'),
                  },
                  {
                    key: 'configuration_files',
                    label: 'Configuration files',
                    onClick: () => navigateCallback('files'),
                  },
                  {
                    key: 'variables',
                    label: 'Variables',
                    onClick: () => navigateCallback('variables'),
                  },
                ] satisfies Array<
                  DropdownOption & {
                    /**
                     * settings key to determine whether to show, or not, this button
                     */
                    key: keyof NonNullable<SubMenuProps['settings']>
                  }
                >
              )
                // By default, all buttons will be hidden, use settings.{button_key} to enable them
                .filter(
                  (button) =>
                    isDefined(navigateButtons.settings) &&
                    navigateButtons.settings[button.key]
                )
                .map(({ key, ...dropdownOptions }) => dropdownOptions)}
            />
          </TooltipButtonWrapper>
        </ConditionalWrapper>
      )}
      {isDefined(navigateButtons.edit) && navigateButtons.edit.enable && (
        <ConditionalWrapper
          condition={isDefined(navigateButtons.edit.errors)}
          wrapper={(children) => (
            <Tooltip
              title={
                (isDefined(navigateButtons.edit) &&
                  navigateButtons.edit.errors?.message) ||
                ''
              }
              style={{ paddingLeft: '10px' }}
            >
              {children}
            </Tooltip>
          )}
        >
          <TooltipButtonWrapper
            {...(isDefined(navigateButtons.edit.errors)
              ? {
                  cursor: 'not-allowed',
                  padding: 'auto',
                }
              : {
                  cursor: 'auto',
                  padding: '0 0 0 10px',
                })}
          >
            <Button
              noMargin
              noPadding
              noIconMargin
              typeSize="medium"
              noPointerEvents={isDefined(navigateButtons.edit.errors)}
              disabled={isDefined(navigateButtons.edit.errors)}
              icon="edit"
              buttonType={ButtonType.Borderless}
              color={getColor('tailwind.gray.400')}
              onClick={() => navigateCallback('edit')}
            />
          </TooltipButtonWrapper>
        </ConditionalWrapper>
      )}
      {isDefined(navigateButtons.remove) && navigateButtons.remove.enable && (
        <ConditionalWrapper
          condition={isDefined(navigateButtons.remove.errors)}
          wrapper={(children) => (
            <Tooltip
              title={
                (isDefined(navigateButtons.remove) &&
                  navigateButtons.remove.errors?.message) ||
                ''
              }
              style={{ paddingLeft: '10px' }}
            >
              {children}
            </Tooltip>
          )}
        >
          <TooltipButtonWrapper
            {...(isDefined(navigateButtons.remove.errors)
              ? {
                  cursor: 'not-allowed',
                  padding: 'auto',
                }
              : {
                  cursor: 'auto',
                  padding: '0 0 0 10px',
                })}
          >
            <Button
              noMargin
              noPadding
              noIconMargin
              typeSize="medium"
              noPointerEvents={isDefined(navigateButtons.remove.errors)}
              disabled={isDefined(navigateButtons.remove.errors)}
              icon="delete"
              buttonType={ButtonType.Borderless}
              color={getColor('tailwind.red.500')}
              onClick={() => navigateCallback('remove')}
            />
          </TooltipButtonWrapper>
        </ConditionalWrapper>
      )}
    </>
  )
}

function SubMenu({
  navigateCrumbs,
  navigateButtons: deprecatedNavigateButtons,
  helpLink,
  ...crudButtonsProps
}: SubMenuProps) {
  const [
    anchorEl,
    setAnchorEl,
  ] = React.useState<HTMLDivElement | null>(null)
  const anchorRef = React.useRef<HTMLDivElement>(null)

  const handleClick = () => {
    Analytics.trackActionEvent('Help Button Clicked', {
      page_title: document.title,
    })
    setAnchorEl(anchorRef.current)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)

  return (
    <Container>
      <Popover
        title="Help Documentation"
        anchorEl={anchorEl}
        onClose={handleClose}
        open={open}
      >
        <iframe src={helpLink} />
      </Popover>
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
        <SubMenuButtons data={deprecatedNavigateButtons} />
        <CrudButtons {...crudButtonsProps} />
        <HelpButtonWrapper
          id="simple-popover"
          ref={anchorRef}
        >
          <FlexContainer
            justify="center"
            align="center"
          >
            <Tooltip title="Help">
              <IconLoader
                accessorName="help"
                size={28}
                color={getColor('tailwind.purple.500')}
                asButton
                onClick={handleClick}
                buttonType={ButtonType.Borderless}
              />
            </Tooltip>
          </FlexContainer>
        </HelpButtonWrapper>
      </ButtonsWrapper>
    </Container>
  )
}

export default SubMenu

export type { SubMenuButtonProps, SubMenuProps }

export { SubMenuButtonType }
