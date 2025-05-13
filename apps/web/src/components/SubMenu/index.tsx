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
  ContainerIcon
} from './styled'
import type { ButtonProps } from 'src/components/Button'
import Button, { ButtonType } from 'src/components/Button'
import FlexContainer from 'src/components/Container/Flex'
import type { DropdownOption } from 'src/components/Dropdown'
import Dropdown, { Variation } from 'src/components/Dropdown'
import type { HelpCenter } from 'src/components/HelpCenter'
import Link from 'src/components/Link'
import { Popover } from 'src/components/Popover'
import Tooltip from 'src/components/Tooltip'
import { Analytics } from 'src/helpers/Analytics'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { IconLoader } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { isDefined } from 'src/utils/type-guards'
import { useNavigate } from '@reach/router'
import { IconComponent, iconLoader } from '@devopness/ui-react'

enum SubMenuButtonType {
  Link = 'link',
  Dialog = 'dialog',
  Dropdown = 'dropdown',
}

type HelpCenter = {
  footer?: React.ReactNode
  onClose?: () => void | Promise<void>
}

function GenericSubmenuButton({
  label,
  url,
  enable,
  errors,
  ...buttonProps
}: {
  label: string
  url: string
} & SubmenuButton &
  ButtonProps) {
  if (!enable) return <></>

  return (
    <Tooltip title={errors?.message ?? ''}>
      <WrapperDiv cursor={isDefined(errors) ? 'not-allowed' : 'auto'}>
        <ConditionalWrapper
          condition={!isDefined(errors)}
          wrapper={(children) => (
            <Link
              to={url}
              style={{ display: 'block', marginRight: 'auto' }}
              hideUnderline
              hideUnderlineOnHover
            >
              {children}
            </Link>
          )}
        >
          <Button
            noMargin
            typeSize="medium"
            noPointerEvents={isDefined(errors)}
            disabled={isDefined(errors)}
            {...buttonProps}
          >
            {label}
          </Button>
        </ConditionalWrapper>
      </WrapperDiv>
    </Tooltip>
  )
}

type SubMenuButtonProps = Omit<ButtonProps, 'onClick'> & {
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
  url?: string
} & Pick<React.ComponentPropsWithoutRef<typeof Link>, 'isExternalUrl'>

type SubmenuButtonError = {
  message: string
}

type SubmenuButton = {
  enable?: boolean
  errors?: SubmenuButtonError
}

type ActionButtonsProps = {
  deploy?: SubmenuButton
  actions?: SubmenuButton & {
    /** Renders actions dropdown instead of button */
    operations?: (Pick<DropdownOption, 'label'> & { name: string })[]
  }
  add?: SubmenuButton & {
    resourceTypeHumanReadable: string
  }
}

type CrudButtonsProps = {
  settings?: Pick<SubmenuButton, 'errors'> & {
    archive?: boolean
    unarchive?: boolean
  }
  edit?: SubmenuButton
  remove?: SubmenuButton
}

type SubmenuButtonPaths =
  | 'edit'
  | 'remove'
  | 'deploy'
  | 'actions'
  | 'archive'
  | 'unarchive'
  | 'add'

type SubmenuButtonsProps = {
  navigateUrl: (
    pathname: SubmenuButtonPaths | Omit<string, SubmenuButtonPaths>
  ) => string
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
   * @deprecated avoid duplicating button declaration
   *
   * move button declaration to component instead
   *
   * Use this for subresource buttons,
   * not included in actions or crud
   * groups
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
      url: redirectUrl,
      label,
      typeAction,
      list,
      notAppear,
      hideDropdownIcon,
      isExternalUrl,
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
                title={tooltipValue!}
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
              <ConditionalWrapper
                condition={!restProps.disabled}
                wrapper={(children) => (
                  <Link
                    to={redirectUrl}
                    style={{ display: 'block', marginRight: 'auto' }}
                    hideUnderline
                    isExternalUrl={isExternalUrl}
                    hideExternalUrlIcon
                    target="_self"
                    hideUnderlineOnHover
                  >
                    {children}
                  </Link>
                )}
              >
                <Button
                  id={`button_submenu_${index}`}
                  key={`button_submenu_${index}`}
                  noMargin
                  typeSize="medium"
                  noPointerEvents={!!tooltipValue}
                  {...restProps}
                >
                  {label}
                </Button>
              </ConditionalWrapper>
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
  navigateUrl,
  ...navigateButtons
}: Pick<SubmenuButtonsProps, 'navigateUrl'> & ActionButtonsProps) {
  return (
    <div style={{ display: 'flex', gap: '5px' }}>
      <GenericSubmenuButton
        label="deploy"
        url={navigateUrl('deploy')}
        {...navigateButtons.deploy}
        buttonType={ButtonType.Primary}
      />
      <GenericSubmenuButton
        label="actions"
        url={navigateUrl('actions')}
        errors={navigateButtons.actions?.errors}
        enable={
          !!navigateButtons.actions?.enable &&
          !isDefined(navigateButtons.actions?.operations)
        }
        buttonType={ButtonType.OutlinedSecondary}
      />
      {isDefined(navigateButtons.actions) &&
        navigateButtons.actions.enable &&
        isDefined(navigateButtons.actions.operations) && (
          <WrapperDiv
            cursor={
              isDefined(navigateButtons.actions.errors) ? 'not-allowed' : 'auto'
            }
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
              items={
                [
                  ...navigateButtons.actions.operations.map(
                    ({ name, ...operation }) => ({
                      url: navigateUrl(name),
                      ...operation,
                    })
                  ),
                  {
                    label: 'View previous actions',
                    brokenSequence: true,
                    url: navigateUrl('actions'),
                  },
                ] satisfies DropdownOption[]
              }
            />
          </WrapperDiv>
        )}
      <GenericSubmenuButton
        label={`add ${navigateButtons.add?.resourceTypeHumanReadable}`}
        url={navigateUrl('add')}
        {...navigateButtons.add}
        buttonType={ButtonType.Primary}
      />
    </div>
  )
}

const SUBMENU_ICON_SIZE = 18

function CrudButtons({
  navigateUrl,
  ...navigateButtons
}: Pick<SubmenuButtonsProps, 'navigateUrl'> & CrudButtonsProps) {
  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      {isDefined(navigateButtons.settings) && (
        <WrapperDiv
          cursor={
            isDefined(navigateButtons.settings.errors) ? 'not-allowed' : 'auto'
          }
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
              color: getColor('gray.600'),
              disabled:
                isDefined(navigateButtons.settings.errors) ||
                Object.keys(navigateButtons.settings).length === 0,
              iconSize: SUBMENU_ICON_SIZE,
            }}
            items={(
              [
                {
                  key: 'archive',
                  label: 'Archive',
                  brokenSequence: true,
                  color: 'red.500',
                  url: navigateUrl('archive'),
                },
                {
                  key: 'unarchive',
                  label: 'Unarchive',
                  brokenSequence: true,
                  color: 'red.500',
                  url: navigateUrl('unarchive'),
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
      <GenericSubmenuButton
        label="edit"
        url={navigateUrl('edit')}
        {...navigateButtons.edit}
        noPadding
        icon="edit"
        buttonType={ButtonType.Borderless}
        color={getColor('gray.600')}
        iconSize={SUBMENU_ICON_SIZE}
      />
      <GenericSubmenuButton
        label="remove"
        url={navigateUrl('remove')}
        {...navigateButtons.remove}
        noPadding
        icon="delete"
        buttonType={ButtonType.Borderless}
        color={getColor('red.500')}
        iconSize={SUBMENU_ICON_SIZE}
      />
    </div>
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
  const navigate = useNavigate()

  const handleClick = () => {
    Analytics.trackActionEvent('Help Button Clicked', {
      page_title: document.title,
    })
    setAnchorEl(anchorRef.current)
  }

  const open = Boolean(anchorEl)

  const isNavigateButtonsVisible = (deprecatedNavigateButtons?.length ?? 0) > 0
  const isActionsGroupVisible =
    buttonGroupsProps.deploy?.enable || buttonGroupsProps.actions?.enable
  const isCrudGroupVisible =
    buttonGroupsProps.edit?.enable ||
    buttonGroupsProps.remove?.enable ||
    isDefined(buttonGroupsProps.settings)

  const showActionsDivider = isNavigateButtonsVisible && isActionsGroupVisible
  const showCrudDivider =
    (isNavigateButtonsVisible || isActionsGroupVisible) && isCrudGroupVisible

  return (
    <Container style={{ borderBottom: '1px solid #E3E3E3', borderTop: '1px solid #E3E3E3'}}>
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
        <iframe
          src={helpLink}
          style={{ paddingLeft: '1rem' }}
        />
      </Popover>
      <NavigateWrapper>
        <ContainerIcon >
          <Button
            buttonType="borderless"
            iconSize={33}
            icon="home"
            noMargin
            noIconMargin
            noPadding
            onClick={() => navigate('/projects')}
            color={getColor('purple.800')}
          />
        </ContainerIcon>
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
            color={getColor('slate.300')}
            style={{
              marginLeft: '10px',
              marginRight: '10px',
            }}
          />
        )}
        <ActionButtons {...buttonGroupsProps} />
        {showCrudDivider && (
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
                color={getColor('purple.800')}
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

export { SubMenuButtonType, ActionButtons }
