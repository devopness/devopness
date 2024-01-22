import React, { Fragment, useMemo } from 'react'

import { Divider } from '@material-ui/core'
import { types } from 'util'

import type { NavigateOptionProps } from './Navigate'
import Navigate from './Navigate'
import {
  Container,
  NavigateWrapper,
  ButtonsWrapper,
  WrapperDiv,
  HelpButtonWrapper,
} from './styled'
import type { ButtonProps } from 'src/components/Button'
import Button, { ButtonType } from 'src/components/Button'
import FlexContainer from 'src/components/Container/Flex'
import type { DropdownOption } from 'src/components/Dropdown'
import Dropdown, { Variation } from 'src/components/Dropdown'
import type { HelpCenter } from 'src/components/HelpCenter'
import { Popover } from 'src/components/Popover'
import Tooltip from 'src/components/Tooltip'
import { Analytics } from 'src/helpers/Analytics'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { IconLoader } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { ResourceAction } from 'src/services/hooks/resourceActions'
import { isDefined } from 'src/utils/type-guards'

enum SubMenuButtonType {
  Link = 'link',
  Dialog = 'dialog',
  Dropdown = 'dropdown',
}

type HelpCenter = {
  footer?: React.ReactNode
  onClose?: () => void | Promise<void>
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

type SubmenuButtonError = {
  message: string
}

type SubmenuButton = {
  enable?: boolean
  errors?: SubmenuButtonError
}

type ActionButtonsProps = {
  deploy?: SubmenuButton
  actions?: Pick<SubmenuButton, 'errors'> & {
    start?: boolean
    stop?: boolean
    reload?: boolean
    restart?: boolean
    getStatus?: boolean
    previousActions?: boolean
  }
}

type CrudButtonsProps = {
  settings?: Pick<SubmenuButton, 'errors'> & {
    archive?: boolean
    unarchive?: boolean
    pipelines?: boolean
    linked_resources?: boolean
    configuration_files?: boolean
    variables?: boolean
  }
  edit?: SubmenuButton
  remove?: SubmenuButton
}

type SubmenuButtonsProps = {
  navigateCallback?: (pathname: string) => void
  actionCallback?: (actionType: ResourceAction) => void
} & ActionButtonsProps &
  CrudButtonsProps

type SubMenuProps = {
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
  helpCenter?: HelpCenter
} & SubmenuButtonsProps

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
          <WrapperDiv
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
          </WrapperDiv>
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
            <WrapperDiv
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
            </WrapperDiv>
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

function ActionButtons({
  navigateCallback = () => null,
  actionCallback = () => null,
  ...navigateButtons
}: Pick<SubmenuButtonsProps, 'navigateCallback' | 'actionCallback'> &
  ActionButtonsProps) {
  return (
    <>
      {isDefined(navigateButtons.deploy) && navigateButtons.deploy.enable && (
        <ConditionalWrapper
          condition={isDefined(navigateButtons.deploy.errors)}
          wrapper={(children) => (
            <Tooltip
              title={
                (isDefined(navigateButtons.deploy) &&
                  navigateButtons.deploy.errors?.message) ||
                ''
              }
              style={{ marginLeft: '15px' }}
            >
              {children}
            </Tooltip>
          )}
        >
          <WrapperDiv
            {...(isDefined(navigateButtons.deploy.errors)
              ? {
                  cursor: 'not-allowed',
                  padding: 'auto',
                }
              : {
                  cursor: 'auto',
                  padding: '0 0 0 15px',
                })}
          >
            <Button
              noMargin
              typeSize="medium"
              noPointerEvents={isDefined(navigateButtons.deploy.errors)}
              disabled={isDefined(navigateButtons.deploy.errors)}
              onClick={() => navigateCallback('run-pipeline')}
            >
              Deploy
            </Button>
          </WrapperDiv>
        </ConditionalWrapper>
      )}
      {isDefined(navigateButtons.actions) && (
        <WrapperDiv
          cursor={
            isDefined(navigateButtons.actions.errors) ? 'not-allowed' : 'auto'
          }
          padding="0 0 0 15px"
        >
          <Dropdown
            id="dropdown_submenu_actions"
            label="actions"
            variation={Variation.DefaultButton}
            tooltip={
              isDefined(navigateButtons.actions.errors)
                ? {
                    value: navigateButtons.actions.errors.message,
                  }
                : undefined
            }
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            buttonProps={{
              revertOrientation: true,
              buttonType: ButtonType.OutlinedSecondary,
              disabled:
                isDefined(navigateButtons.actions.errors) ||
                Object.keys(navigateButtons.actions).length === 0,
            }}
            items={(
              [
                {
                  key: 'start',
                  label: 'Start',
                  onClick: () => actionCallback('start'),
                },
                {
                  key: 'stop',
                  label: 'Stop',
                  onClick: () => actionCallback('stop'),
                },
                {
                  key: 'reload',
                  label: 'Reload',
                  onClick: () => actionCallback('reload'),
                },
                {
                  key: 'restart',
                  label: 'Restart',
                  onClick: () => actionCallback('restart'),
                },
                {
                  key: 'getStatus',
                  label: 'Get status',
                  onClick: () => actionCallback('get_status'),
                },
                {
                  key: 'previousActions',
                  label: 'View previous actions',
                  brokenSequence: true,
                  onClick: () => navigateCallback('actions'),
                },
              ] satisfies Array<
                DropdownOption & {
                  /**
                   * actions key to determine whether to show, or not, this button
                   */
                  key: keyof NonNullable<SubMenuProps['actions']>
                }
              >
            )
              // By default, all buttons will be hidden, use actions.{button_key} to enable them
              .filter(
                (button) =>
                  isDefined(navigateButtons.actions) &&
                  navigateButtons.actions[button.key]
              )
              .map(({ key, ...dropdownOptions }) => dropdownOptions)}
          />
        </WrapperDiv>
      )}
    </>
  )
}

const SUBMENU_ICON_SIZE = 18

function CrudButtons({
  navigateCallback = () => null,
  ...navigateButtons
}: Pick<SubmenuButtonsProps, 'navigateCallback'> & CrudButtonsProps) {
  return (
    <>
      {isDefined(navigateButtons.settings) && (
        <WrapperDiv
          cursor={
            isDefined(navigateButtons.settings.errors) ? 'not-allowed' : 'auto'
          }
          padding="0 0 0 15px"
        >
          <Dropdown
            id="dropdown_submenu_settings"
            label="settings"
            variation={Variation.DefaultButton}
            tooltip={{
              value:
                (isDefined(navigateButtons.settings) &&
                  navigateButtons.settings.errors?.message) ||
                '',
            }}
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
              iconSize: SUBMENU_ICON_SIZE,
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
                {
                  key: 'archive',
                  label: 'Archive',
                  brokenSequence: true,
                  color: 'tailwind.red.500',
                  onClick: () => navigateCallback('archive'),
                },
                {
                  key: 'unarchive',
                  label: 'Unarchive',
                  brokenSequence: true,
                  color: 'tailwind.red.500',
                  onClick: () => navigateCallback('unarchive'),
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
        </WrapperDiv>
      )}
      {isDefined(navigateButtons.edit) && navigateButtons.edit.enable && (
        <Tooltip
          title={
            (isDefined(navigateButtons.edit) &&
              navigateButtons.edit.errors?.message) ||
            ''
          }
          style={{ paddingLeft: '10px' }}
        >
          <WrapperDiv
            cursor={
              isDefined(navigateButtons.edit.errors) ? 'not-allowed' : 'auto'
            }
          >
            <Button
              noMargin
              noPadding
              typeSize="medium"
              noPointerEvents={isDefined(navigateButtons.edit.errors)}
              disabled={isDefined(navigateButtons.edit.errors)}
              icon="edit"
              buttonType={ButtonType.Borderless}
              color={getColor('tailwind.gray.400')}
              onClick={() => navigateCallback('edit')}
              iconSize={SUBMENU_ICON_SIZE}
            >
              edit
            </Button>
          </WrapperDiv>
        </Tooltip>
      )}
      {isDefined(navigateButtons.remove) && navigateButtons.remove.enable && (
        <Tooltip
          title={
            (isDefined(navigateButtons.remove) &&
              navigateButtons.remove.errors?.message) ||
            ''
          }
          style={{ paddingLeft: '10px' }}
        >
          <WrapperDiv
            cursor={
              isDefined(navigateButtons.remove.errors) ? 'not-allowed' : 'auto'
            }
          >
            <Button
              noMargin
              noPadding
              typeSize="medium"
              noPointerEvents={isDefined(navigateButtons.remove.errors)}
              disabled={isDefined(navigateButtons.remove.errors)}
              icon="delete"
              buttonType={ButtonType.Borderless}
              color={getColor('tailwind.red.500')}
              onClick={() => navigateCallback('remove')}
              iconSize={SUBMENU_ICON_SIZE}
            >
              remove
            </Button>
          </WrapperDiv>
        </Tooltip>
      )}
    </>
  )
}

function SubMenu({
  navigateCrumbs,
  navigateButtons: deprecatedNavigateButtons,
  helpCenter,
  helpLink,
  ...buttonGroupsProps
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

  const open = Boolean(anchorEl)

  const isNavigateButtonsVisible =
    isDefined(deprecatedNavigateButtons) && deprecatedNavigateButtons.length > 0
  const isActionsGroupVisible =
    (isDefined(buttonGroupsProps.deploy) && buttonGroupsProps.deploy.enable) ||
    isDefined(buttonGroupsProps.actions)
  const isCrudGroupVisible =
    (isDefined(buttonGroupsProps.edit) && buttonGroupsProps.edit.enable) ||
    (isDefined(buttonGroupsProps.remove) && buttonGroupsProps.remove.enable) ||
    isDefined(buttonGroupsProps.settings)

  const showActionsDivider = isNavigateButtonsVisible && isActionsGroupVisible
  const showCrudDivider =
    (isNavigateButtonsVisible || isActionsGroupVisible) && isCrudGroupVisible

  return (
    <Container>
      <Popover
        title="Help Documentation"
        anchorEl={anchorEl}
        onClose={async () => {
          const isAsyncOnClose = types.isAsyncFunction(helpCenter?.onClose)
          if (helpCenter?.onClose && !types.isAsyncFunction)
            helpCenter.onClose()
          else if (helpCenter?.onClose && isAsyncOnClose)
            await helpCenter?.onClose()
          setAnchorEl(null)
        }}
        open={open}
        footer={helpCenter?.footer}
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
        {showActionsDivider && (
          <Divider
            orientation="vertical"
            flexItem
            color={getColor('tailwind.gray.250')}
            style={{
              margin: '0 0 0 10px',
            }}
          />
        )}
        <ActionButtons {...buttonGroupsProps} />
        {showCrudDivider && (
          <Divider
            orientation="vertical"
            flexItem
            color={getColor('tailwind.gray.250')}
            style={{
              margin: '0 0 0 10px',
            }}
          />
        )}
        <CrudButtons {...buttonGroupsProps} />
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
